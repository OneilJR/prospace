// backend/models/Property.js
const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Property title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Property description is required']
  },
  price: {
    type: Number,
    required: [true, 'Property price is required']
  },
  location: {
    city: { type: String, required: [true, 'City is required'] },
    country: { type: String, required: [true, 'Country is required'] }
  },
  propertyType: {
    type: String,
    required: [true, 'Property type is required'],
    enum: ['House', 'Apartment', 'Condo', 'Studio', 'Villa'] // Restricts input to valid listing types
  },
  imageUrls: {
    type: [String],
    default: []
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Establishes server-level database ownership linked back to the User model
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);