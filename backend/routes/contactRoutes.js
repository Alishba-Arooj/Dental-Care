
const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const ContactMessage = require('../models/ContactMessage');
const protectAdmin = require('../middleware/authMiddleware');

// Handle MongoDB Errors
const handleError = (error, res, defaultMessage) => {
    if (error.name === 'ValidationError') {
        return res.status(400).json({
            message: 'Validation failed',
            error: error.message
        });
    }

    if (error.name === 'CastError') {
        return res.status(400).json({
            message: 'Invalid contact message ID'
        });
    }

    console.error(error);

    return res.status(500).json({
        message: defaultMessage
    });
};

// Save Contact Message - Public Route
router.post('/', async (req, res) => {
    try {
        const newMessage = new ContactMessage(req.body);

        await newMessage.save();

        res.status(201).json({
            message: 'Contact message submitted successfully!'
        });

    } catch (error) {
        handleError(error, res, 'Failed to submit contact message');
    }
});

// Get All Contact Messages - Admin Only
router.get('/', protectAdmin, async (req, res) => {
    try {
        const messages = await ContactMessage.find().sort({
            createdAt: -1
        });

        res.status(200).json(messages);

    } catch (error) {
        handleError(error, res, 'Failed to fetch contact messages');
    }
});

// Update Read/Unread Status - Admin Only
router.patch('/:id/read-status', protectAdmin, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid contact message ID'
            });
        }

        const { isRead } = req.body;

        if (typeof isRead !== 'boolean') {
            return res.status(400).json({
                message: 'isRead must be true or false'
            });
        }

        const updatedMessage = await ContactMessage.findByIdAndUpdate(
            req.params.id,
            { isRead },
            { new: true, runValidators: true }
        );

        if (!updatedMessage) {
            return res.status(404).json({
                message: 'Contact message not found'
            });
        }

        res.status(200).json({
            message: 'Contact message status updated successfully!',
            contactMessage: updatedMessage
        });

    } catch (error) {
        handleError(error, res, 'Failed to update contact message status');
    }
});

// Delete Contact Message - Admin Only
router.delete('/:id', protectAdmin, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid contact message ID'
            });
        }

        const deletedMessage = await ContactMessage.findByIdAndDelete(
            req.params.id
        );

        if (!deletedMessage) {
            return res.status(404).json({
                message: 'Contact message not found'
            });
        }

        res.status(200).json({
            message: 'Contact message deleted successfully!'
        });

    } catch (error) {
        handleError(error, res, 'Failed to delete contact message');
    }
});

module.exports = router;
