const Groq = require('groq-sdk');
const { prepareFileForExtraction } = require('./extractionService');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// llama-3.3-70b-versatile → text extraction + itinerary generation (supports JSON mode)
// llama-3.2-90b-vision-preview → image document parsing (vision capable)
const TEXT_MODEL   = 'llama-3.3-70b-versatile';
const VISION_MODEL = 'meta-llama/llama-4-scout-17b-16e-instruct';

/* ── Helpers ─────────────────────────────────────────────────────── */

const parseJSON = (raw) => {
  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i,     '')
    .replace(/```\s*$/i,     '')
    .trim();
  return JSON.parse(cleaned);
};

const mergeExtracted = (list) => {
  const out = {
    flights:     [],
    hotels:      [],
    destinations: [],
    travelDates: { start: null, end: null },
  };

  for (const d of list) {
    if (!d) continue;
    out.flights.push(...(d.flights     || []));
    out.hotels.push( ...(d.hotels      || []));
    out.destinations.push(...(d.destinations || []));
    if (d.travelDates?.start && !out.travelDates.start) out.travelDates.start = d.travelDates.start;
    if (d.travelDates?.end   && !out.travelDates.end)   out.travelDates.end   = d.travelDates.end;
  }

  out.destinations = [...new Set(out.destinations)];
  return out;
};

/* ── Prompts ─────────────────────────────────────────────────────── */

const EXTRACTION_SCHEMA = `{
  "flights": [
    {
      "airline": "string or null",
      "flightNumber": "string or null",
      "from": "city or airport name",
      "to": "city or airport name",
      "departureDate": "YYYY-MM-DD or null",
      "departureTime": "HH:MM or null",
      "arrivalDate": "YYYY-MM-DD or null",
      "arrivalTime": "HH:MM or null",
      "bookingRef": "string or null",
      "passengerName": "string or null"
    }
  ],
  "hotels": [
    {
      "name": "string or null",
      "address": "string or null",
      "checkIn": "YYYY-MM-DD or null",
      "checkOut": "YYYY-MM-DD or null",
      "bookingRef": "string or null",
      "roomType": "string or null"
    }
  ],
  "destinations": ["array of city or country names"],
  "travelDates": { "start": "YYYY-MM-DD or null", "end": "YYYY-MM-DD or null" }
}`;

const extractionUserMsg = (documentText) =>
  `Extract every travel booking detail from the document below and return ONLY valid JSON matching this schema (use null for any missing field):\n${EXTRACTION_SCHEMA}\n\nDOCUMENT:\n${documentText}`;

const extractionImageMsg = (base64, mimeType) => [
  {
    type: 'image_url',
    image_url: { url: `data:${mimeType};base64,${base64}` },
  },
  {
    type: 'text',
    text: `Extract every travel booking detail from this document image and return ONLY valid JSON matching this schema (use null for any missing field):\n${EXTRACTION_SCHEMA}`,
  },
];

const itineraryUserMsg = (data) =>
  `Create a travel itinerary STRICTLY based on the confirmed bookings below. Return ONLY valid JSON.

CONFIRMED BOOKINGS (use ONLY these destinations, dates, and flights — do NOT invent other cities):
${JSON.stringify(data, null, 2)}

JSON structure to follow exactly:
{
  "title": "descriptive trip title using the ACTUAL destination from the bookings",
  "overview": "2-3 sentence trip summary mentioning the ACTUAL cities",
  "destination": "primary destination city/country from the bookings",
  "totalDays": <number based on actual travel dates>,
  "days": [
    {
      "dayNumber": 1,
      "date": "YYYY-MM-DD from actual booking dates",
      "title": "short day title",
      "theme": "e.g. Arrival & Explore",
      "activities": [
        {
          "time": "HH:MM",
          "type": "transport | hotel | activity | meal | sightseeing | other",
          "title": "activity title",
          "description": "practical details including addresses or ticket info",
          "location": "specific place name in the ACTUAL destination",
          "duration": "e.g. 2 hours",
          "tips": "one practical tip for this activity"
        }
      ]
    }
  ],
  "generalTips": ["5 to 8 practical travel tips relevant to the ACTUAL destination"],
  "packingList": ["8 to 12 essential packing items"]
}

CRITICAL RULES:
- The destination MUST match the bookings (e.g. if flight is to Goa, plan a Goa itinerary — not Paris, not any other city)
- Anchor every day's schedule to confirmed flights and hotel check-ins/check-outs
- Fill gaps with realistic activities for the ACTUAL destination only
- Include at least one local meal suggestion per day
- Keep timing realistic with transit buffers
- Return ONLY the JSON object, no explanation`;

/* ── Public functions ─────────────────────────────────────────────── */

/**
 * Step 1 — extract structured travel data from uploaded files.
 * PDFs are text-extracted locally; images go to the vision model.
 */
const extractTravelData = async (files) => {
  const textChunks = [];
  const images     = [];

  for (const file of files) {
    const prepared = await prepareFileForExtraction(file);
    if (prepared.type === 'text') {
      textChunks.push(prepared.content);
    } else {
      images.push(prepared.content); // { data: base64, mimeType }
    }
  }

  const results = [];

  // --- PDF text documents ---
  if (textChunks.length > 0) {
    const combined = textChunks.join('\n\n---\n\n');
    const res = await groq.chat.completions.create({
      model: TEXT_MODEL,
      messages: [
        {
          role: 'system',
          content: 'You are a travel document parser. Extract booking info and return valid JSON only.',
        },
        {
          role: 'user',
          content: extractionUserMsg(combined),
        },
      ],
      temperature: 0.1,
      response_format: { type: 'json_object' },
    });

    results.push(parseJSON(res.choices[0].message.content));
  }

  // --- Image documents (vision model) ---
  for (const img of images) {
    const res = await groq.chat.completions.create({
      model: VISION_MODEL,
      messages: [
        {
          role: 'system',
          content: 'You are a travel document parser. Look carefully at the provided image and extract ALL visible booking details (flights, hotels, dates, passenger names, booking references). Return ONLY valid JSON — no prose, no markdown fences.',
        },
        {
          role: 'user',
          content: extractionImageMsg(img.data, img.mimeType),
        },
      ],
      temperature: 0.1,
      max_tokens: 2048,
    });

    try {
      results.push(parseJSON(res.choices[0].message.content));
    } catch {
      // Vision model returned non-JSON — skip gracefully
    }
  }

  return mergeExtracted(results);
};

/**
 * Step 2 — generate a full itinerary from extracted booking data.
 */
const generateItinerary = async (extractedData) => {
  const res = await groq.chat.completions.create({
    model: TEXT_MODEL,
    messages: [
      {
        role: 'system',
        content: 'You are an expert travel planner. Create detailed, realistic day-by-day travel itineraries. Return valid JSON only.',
      },
      {
        role: 'user',
        content: itineraryUserMsg(extractedData),
      },
    ],
    temperature: 0.7,
    max_tokens: 8192,
    response_format: { type: 'json_object' },
  });

  return parseJSON(res.choices[0].message.content);
};

module.exports = { extractTravelData, generateItinerary };
