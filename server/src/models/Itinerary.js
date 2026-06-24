const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  time: String,
  type: {
    type: String,
    enum: ['transport', 'hotel', 'activity', 'meal', 'sightseeing', 'other'],
    default: 'activity',
  },
  title: String,
  description: String,
  location: String,
  duration: String,
  tips: String,
});

const daySchema = new mongoose.Schema({
  dayNumber: { type: Number, required: true },
  date: String,
  title: String,
  theme: String,
  activities: [activitySchema],
});

const flightSchema = new mongoose.Schema({
  airline: String,
  flightNumber: String,
  from: String,
  to: String,
  departureDate: String,
  departureTime: String,
  arrivalDate: String,
  arrivalTime: String,
  bookingRef: String,
  passengerName: String,
});

const hotelSchema = new mongoose.Schema({
  name: String,
  address: String,
  checkIn: String,
  checkOut: String,
  bookingRef: String,
  roomType: String,
});

const documentSchema = new mongoose.Schema({
  filename: String,
  originalName: String,
  mimetype: String,
  size: Number,
  path: String,
  uploadedAt: { type: Date, default: Date.now },
});

const itinerarySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    documents: [documentSchema],
    extractedData: {
      flights: [flightSchema],
      hotels: [hotelSchema],
      destinations: [String],
      travelDates: {
        start: String,
        end: String,
      },
      rawText: String,
    },
    itinerary: {
      overview: String,
      destination: String,
      totalDays: Number,
      days: [daySchema],
      generalTips: [String],
      packingList: [String],
    },
    shareToken: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },
    isShared: {
      type: Boolean,
      default: false,
    },
    shareExpiresAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Itinerary', itinerarySchema);
