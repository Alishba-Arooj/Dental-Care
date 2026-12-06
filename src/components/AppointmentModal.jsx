
import { useState, useEffect, useRef } from 'react';

function AppointmentModal() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        service: '',
    });

    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('success');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const messageTimer = useRef(null);

    // Automatically hide success/error message after 5 seconds
    useEffect(() => {
        if (!message) return;

        clearTimeout(messageTimer.current);

        messageTimer.current = setTimeout(() => {
            setMessage('');
        }, 5000);

        return () => {
            clearTimeout(messageTimer.current);
        };
    }, [message]);

    // Clear message when modal closes
    useEffect(() => {
        const modalElement = document.getElementById('appointmentModal');

        const handleModalHidden = () => {
            clearTimeout(messageTimer.current);
            setMessage('');
            setMessageType('success');
        };

        modalElement?.addEventListener(
            'hidden.bs.modal',
            handleModalHidden
        );

        return () => {
            clearTimeout(messageTimer.current);

            modalElement?.removeEventListener(
                'hidden.bs.modal',
                handleModalHidden
            );
        };
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));

        // Hide previous message when user starts editing
        setMessage('');
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');

        // Remove extra spaces
        const cleanedData = {
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            date: formData.date,
            time: formData.time,
            service: formData.service
        };

        // Name validation - minimum 3 characters
        if (cleanedData.name.length < 3) {
            setMessageType('danger');
            setMessage(
                'Name must contain at least 3 characters.'
            );
            return;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(cleanedData.email)) {
            setMessageType('danger');
            setMessage('Please enter a valid email address.');
            return;
        }

        // Phone validation
        const phonePattern = /^\+?[0-9\s-]{10,20}$/;
        const phoneDigits = cleanedData.phone.replace(/\D/g, '');

        if (
            !phonePattern.test(cleanedData.phone) ||
            phoneDigits.length < 10 ||
            phoneDigits.length > 15
        ) {
            setMessageType('danger');
            setMessage(
                'Please enter a valid phone number with 10 to 15 digits.'
            );
            return;
        }

        // Date validation
        const today = new Date();

        const localToday = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0')
        ].join('-');

        if (!cleanedData.date) {
            setMessageType('danger');
            setMessage('Please select an appointment date.');
            return;
        }

        if (cleanedData.date < localToday) {
            setMessageType('danger');
            setMessage(
                'Past dates are not allowed. Please select today or a future date.'
            );
            return;
        }

        // Time validation
        if (!cleanedData.time) {
            setMessageType('danger');
            setMessage('Please select an appointment time.');
            return;
        }

        // Service validation
        if (!cleanedData.service) {
            setMessageType('danger');
            setMessage('Please select a dental service.');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch(
                'https://dental-care-9dtx.vercel.app/api/appointments',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(cleanedData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Appointment booking failed.'
                );
            }

            setMessageType('success');
            setMessage(
                'Your appointment request has been submitted successfully!'
            );

            // Reset form after successful booking
            setFormData({
                name: '',
                email: '',
                phone: '',
                date: '',
                time: '',
                service: ''
            });

        } catch (error) {
            setMessageType('danger');
            setMessage('Error: ' + error.message);

        } finally {
            setIsSubmitting(false);
        }
    };

    // Today's date for minimum date selection
    const today = new Date();

    const minDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0')
    ].join('-');

    return (
        <div
            className="modal fade"
            id="appointmentModal"
            tabIndex="-1"
            aria-labelledby="appointmentModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content rounded-4">

                    <div className="modal-header">
                        <h5
                            className="modal-title fw-bold"
                            id="appointmentModalLabel"
                        >
                            Book Your Appointment
                        </h5>

                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                        ></button>
                    </div>

                    <div className="modal-body p-4">

                        {message && (
                            <div
                                className={`alert alert-${messageType}`}
                                role="alert"
                            >
                                <i
                                    className={`bi ${
                                        messageType === 'success'
                                            ? 'bi-check-circle-fill'
                                            : 'bi-exclamation-triangle-fill'
                                    } me-2`}
                                ></i>

                                {message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label className="form-label">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    minLength="3"
                                    maxLength="50"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    maxLength="100"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    className="form-control"
                                    placeholder="Enter your phone number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    maxLength="20"
                                    required
                                />
                            </div>

                            <div className="row">

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">
                                        Appointment Date
                                    </label>

                                    <input
                                        type="date"
                                        name="date"
                                        className="form-control"
                                        value={formData.date}
                                        onChange={handleChange}
                                        min={minDate}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">
                                        Appointment Time
                                    </label>

                                    <input
                                        type="time"
                                        name="time"
                                        className="form-control"
                                        value={formData.time}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Select Service
                                </label>

                                <select
                                    name="service"
                                    className="form-select"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">
                                        Choose a service
                                    </option>

                                    <option value="General Cleaning">
                                        General Cleaning
                                    </option>

                                    <option value="Teeth Whitening">
                                        Teeth Whitening
                                    </option>

                                    <option value="Braces & Aligners">
                                        Braces & Aligners
                                    </option>

                                    <option value="Root Canal Therapy">
                                        Root Canal Therapy
                                    </option>

                                    <option value="Dental Implants">
                                        Dental Implants
                                    </option>

                                    <option value="Cosmetic Dentistry">
                                        Cosmetic Dentistry
                                    </option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100 rounded-pill"
                                disabled={isSubmitting}
                            >
                                {isSubmitting
                                    ? 'Submitting...'
                                    : 'Submit Appointment Request'}
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AppointmentModal;
