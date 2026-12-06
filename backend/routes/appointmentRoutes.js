
const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Appointment = require('../models/Appointment');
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
            message: 'Invalid appointment ID'
        });
    }

    console.error(error);

    return res.status(500).json({
        message: defaultMessage
    });
};

// Save Appointment - Public Route
router.post('/', async (req, res) => {
    try {
        const newAppointment = new Appointment(req.body);
        await newAppointment.save();

        res.status(201).json({
            message: 'Appointment booked successfully!'
        });

    } catch (error) {
        handleError(error, res, 'Failed to book appointment');
    }
});

// Get All Appointments - Admin Only
router.get('/', protectAdmin, async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({
            createdAt: -1
        });

        res.status(200).json(appointments);

    } catch (error) {
        handleError(error, res, 'Failed to fetch appointments');
    }
});

// Update Appointment Status - Admin Only
router.patch('/:id/status', protectAdmin, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid appointment ID'
            });
        }

        const allowedStatuses = [
            'Pending',
            'Confirmed',
            'Completed',
            'Cancelled'
        ];

        const { status } = req.body;

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid appointment status'
            });
        }

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!appointment) {
            return res.status(404).json({
                message: 'Appointment not found'
            });
        }

        res.status(200).json({
            message: 'Appointment status updated successfully!',
            appointment
        });

    } catch (error) {
        handleError(error, res, 'Failed to update appointment status');
    }
});

// Delete Appointment - Admin Only
router.delete('/:id', protectAdmin, async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid appointment ID'
            });
        }

        const deletedAppointment = await Appointment.findByIdAndDelete(
            req.params.id
        );

        if (!deletedAppointment) {
            return res.status(404).json({
                message: 'Appointment not found'
            });
        }

        res.status(200).json({
            message: 'Appointment deleted successfully!'
        });

    } catch (error) {
        handleError(error, res, 'Failed to delete appointment');
    }
});

module.exports = router;
