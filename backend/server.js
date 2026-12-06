
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./db');

const appointmentRoutes = require('./routes/appointmentRoutes');
const contactRoutes = require('./routes/contactRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

const PORT = process.env.PORT || 5000;

// Allowed frontend URLs
const allowedOrigins = [
    'http://localhost:5173',
    'https://dental-care-woad-delta.vercel.app'
];

// Middleware
app.use(express.json());

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests without an origin (e.g. server-side health checks)
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error('Not allowed by CORS'));
    }
}));

// Connect MongoDB
connectDB();

// API Routes
app.use('/api/appointments', appointmentRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);

// Test Route
app.get('/', (req, res) => {
    res.send('Dental Care Backend Server is Running!');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Dental Care backend is running on port ${PORT}`);
});
