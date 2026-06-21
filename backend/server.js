// backend/server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/authRoutes');
const propertyRoutes = require('./routes/propertyRoutes');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// 🔍 DIAGNOSTIC LOGS: This will tell us exactly which file is empty/broken
//console.log('--- DIAGNOSTIC CHECK ---');
//console.log('authRoutes loaded as:', typeof authRoutes, authRoutes);
//console.log('propertyRoutes loaded as:', typeof propertyRoutes, propertyRoutes);
//console.log('------------------------');

// RESTful Route Mappings
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Express Server awake on port ${PORT}`);
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected!'))
  .catch((err) => console.error('❌ DB Error:', err.message));