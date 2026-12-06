
const mongoose = require('mongoose');

const contactMessageSchema = new mongoose.Schema({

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

    subject: {
        type: String,
        required: [true, 'Subject is required'],
        trim: true,
        minlength: [3, 'Subject must contain at least 3 characters'],
        maxlength: [100, 'Subject cannot exceed 100 characters']
    },

    message: {
        type: String,
        required: [true, 'Message is required'],
        trim: true,
        minlength: [10, 'Message must contain at least 10 characters'],
        maxlength: [1000, 'Message cannot exceed 1000 characters']
    },

    isRead: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

const ContactMessage = mongoose.model(
    'ContactMessage',
    contactMessageSchema
);

module.exports = ContactMessage;
