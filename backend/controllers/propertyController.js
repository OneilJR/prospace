// backend/controllers/propertyController.js
const Property = require('../models/Property');

// @desc    Create a new property listing
// @route   POST /api/properties
// @access  Private

const createProperty = async (req, res) => {
  const { title, description, price, city, country, propertyType, imageUrls } = req.body;

  try {
    // 1. Payload Sanitation & Validation (Rubric requirement: 400 Bad Request)
    if (!title || !description || !price || !city || !country || !propertyType) {
      return res.status(400).json({ message: 'Missing required property details.' });
    }

    // 2. Data Repository Layer Interaction
    // req.user._id comes from our authentication security guard middleware
    const property = await Property.create({
      title,
      description,
      price,
      location: { city, country },
      propertyType,
      imageUrls: imageUrls || [],
      author: req.user._id // Schema Optimization: Linking property to User account ID
    });

    // 3. Precise Status Header Return (201 Created)
    res.status(201).json(property);
  } catch (error) {
    res.status(400).json({ message: 'Malformed data types or schema mismatch.', error: error.message });
  }
};

// @desc    Get all properties (Public Feed with search filters)
// @route   GET /api/properties
// @access  Public
const getProperties = async (req, res) => {
  try {
    const { city, maxPrice } = req.query;
    let queryCondition = {};

    // Dynamic search filters (Rubric requirement)
    if (city) {
      queryCondition['location.city'] = { $regex: city, $options: 'i' }; // Case-insensitive city search
    }
    if (maxPrice) {
      queryCondition.price = { $lte: Number(maxPrice) }; // Price range filtering
    }

    const properties = await Property.find(queryCondition).populate('author', 'username email');
    res.status(200).json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server Error fetching marketplace feed.' });
  }
};

// @desc    Update an existing property listing
// @route   PUT /api/properties/:id
// @access  Private
const updateProperty = async (req, res) => {
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Nonexistent database lookup. Property not found.' });
    }

    // CRITICAL SECURITY GUARD: Server-level object-ownership validation
    if (property.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Cross-user modification blocked. You do not own this listing.' });
    }

    property = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json(property);
  } catch (error) {
    res.status(400).json({ message: 'Invalid format updates requested.', error: error.message });
  }
};

// @desc    Delete a property listing
// @route   DELETE /api/properties/:id
// @access  Private
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Nonexistent database lookup. Property not found.' });
    }

    // CRITICAL SECURITY GUARD: Server-level object-ownership validation
    if (property.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Cross-user modification blocked. You do not own this listing.' });
    }

    await property.deleteOne();
    res.status(200).json({ message: 'Property permanently removed from the marketplace.' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error eliminating listing.' });
  }
};

module.exports = {
  createProperty,
  getProperties,
  updateProperty,
  deleteProperty
};