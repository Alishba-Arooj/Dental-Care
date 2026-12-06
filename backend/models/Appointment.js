
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [3, 'Name must contain at least 3 characters'],
        maxlength: [50, 'Name cannot exceed 50 characters']
    },

    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        lowercase: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            'Please enter a valid email address'
        ]
    },

    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true,
        minlength: [10, 'Phone number must contain at least 10 characters'],
        maxlength: [20, 'Phone number cannot exceed 20 characters'],
        match: [
            /^\+?[0-9\s-]+$/,
            'Please enter a valid phone number'
        ]
    },

    date: {
        type: String,
        required: [true, 'Appointment date is required']
    },

    time: {
        type: String,
        required: [true, 'Appointment time is required']
    },

    service: {
        type: String,
        required: [true, 'Please select a service'],
        trim: true
    },

    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
        default: 'Pending'
    }

}, { timestamps: true });

const Appointment = mongoose.model('Appointment', appointmentSchema);

module.exports = Appointment;
