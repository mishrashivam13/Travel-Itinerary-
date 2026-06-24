const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const Itinerary = require('../models/Itinerary');
const { extractTravelData, generateItinerary } = require('../services/aiService');

/**
 * POST /api/itineraries/generate
 * Upload documents, extract data, generate itinerary via AI.
 */
const generate = async (req, res, next) => {
  const files = req.files;

  try {
    if (!files || files.length === 0) {
      return res.status(400).json({ message: 'At least one document is required' });
    }

    // Step 1: Extract structured data from all uploaded files
    const extractedData = await extractTravelData(files);

    // Guard: refuse to generate if no real booking data was found
    const hasFlights      = extractedData.flights?.length > 0;
    const hasHotels       = extractedData.hotels?.length > 0;
    const hasDestinations = extractedData.destinations?.length > 0;
    const hasDate         = extractedData.travelDates?.start;

    if (!hasFlights && !hasHotels && !hasDestinations && !hasDate) {
      files.forEach((f) => { if (fs.existsSync(f.path)) fs.unlinkSync(f.path); });
      return res.status(422).json({
        message: 'Could not extract any booking details from the uploaded document. Please upload a clear flight ticket, hotel confirmation, or travel itinerary.',
      });
    }

    // Step 2: Generate itinerary from extracted data
    const itineraryData = await generateItinerary(extractedData);

    // Step 3: Build document metadata array
    const documents = files.map((f) => ({
      filename: f.filename,
      originalName: f.originalname,
      mimetype: f.mimetype,
      size: f.size,
      path: f.path,
    }));

    // Step 4: Persist to database
    const itinerary = await Itinerary.create({
      userId: req.user._id,
      title: itineraryData.title || 'My Travel Itinerary',
      documents,
      extractedData: {
        flights: extractedData.flights || [],
        hotels: extractedData.hotels || [],
        destinations: extractedData.destinations || [],
        travelDates: extractedData.travelDates || {},
      },
      itinerary: itineraryData,
    });

    res.status(201).json({ itinerary });
  } catch (error) {
    // Clean up uploaded files on failure
    if (files) {
      files.forEach((f) => {
        if (fs.existsSync(f.path)) fs.unlinkSync(f.path);
      });
    }
    next(error);
  }
};

/**
 * GET /api/itineraries
 * List current user's itineraries (newest first).
 */
const list = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(20, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;

    const [itineraries, total] = await Promise.all([
      Itinerary.find({ userId: req.user._id })
        .select('-extractedData.rawText -documents.path')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Itinerary.countDocuments({ userId: req.user._id }),
    ]);

    res.json({
      itineraries,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/itineraries/:id
 * Get a single itinerary by ID (owner only).
 */
const getOne = async (req, res, next) => {
  try {
    const itinerary = await Itinerary.findOne({
      _id: req.params.id,
      userId: req.user._id,
    }).select('-documents.path');

    if (!itinerary) {
      return res.status(404).json({ message: 'Itinerary not found' });
    }

    res.json({ itinerary });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/itineraries/:id
 * Delete an itinerary and its associated uploaded files.
 */
const remove = async (req, res, next) => {
  try {
    const itinerary = await Itinerary.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!itinerary) {
      return res.status(404).json({ message: 'Itinerary not found' });
    }

    // Remove uploaded files from disk
    itinerary.documents.forEach((doc) => {
      if (doc.path && fs.existsSync(doc.path)) {
        fs.unlinkSync(doc.path);
      }
    });

    await itinerary.deleteOne();
    res.json({ message: 'Itinerary deleted successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/itineraries/:id/share
 * Toggle sharing. Returns the share token when enabled.
 */
const toggleShare = async (req, res, next) => {
  try {
    const itinerary = await Itinerary.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!itinerary) {
      return res.status(404).json({ message: 'Itinerary not found' });
    }

    if (itinerary.isShared) {
      // Disable sharing
      itinerary.isShared = false;
      itinerary.shareToken = undefined;
      itinerary.shareExpiresAt = undefined;
    } else {
      // Enable sharing with a fresh token
      itinerary.shareToken = uuidv4();
      itinerary.isShared = true;
    }

    await itinerary.save();

    res.json({
      isShared: itinerary.isShared,
      shareToken: itinerary.shareToken || null,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/itineraries/share/:token
 * Public endpoint — fetch a shared itinerary by its token.
 */
const getShared = async (req, res, next) => {
  try {
    const itinerary = await Itinerary.findOne({
      shareToken: req.params.token,
      isShared: true,
    })
      .select('-documents.path -extractedData.rawText')
      .populate('userId', 'name');

    if (!itinerary) {
      return res.status(404).json({ message: 'Shared itinerary not found or link has expired' });
    }

    res.json({ itinerary });
  } catch (error) {
    next(error);
  }
};

module.exports = { generate, list, getOne, remove, toggleShare, getShared };
