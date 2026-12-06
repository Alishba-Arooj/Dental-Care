
import { useState, useEffect } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [statusMessage, setStatusMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Automatically hide status message after 5 seconds
  useEffect(() => {
    if (!statusMessage) return;

    const timer = setTimeout(() => {
      setStatusMessage('');
    }, 5000);

    return () => clearTimeout(timer);
  }, [statusMessage]);

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));

    // Hide previous message when user starts typing
    setStatusMessage('');
  }

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();

    setStatusMessage('');

    // Remove extra spaces
    const cleanedData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim()
    };

    // Name validation - minimum 3 characters
    if (cleanedData.name.length < 3) {
      setMessageType('danger');
      setStatusMessage(
        'Name must contain at least 3 characters.'
      );
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanedData.email)) {
      setMessageType('danger');
      setStatusMessage(
        'Please enter a valid email address.'
      );
      return;
    }

    // Subject validation
    if (cleanedData.subject.length < 3) {
      setMessageType('danger');
      setStatusMessage(
        'Subject must contain at least 3 characters.'
      );
      return;
    }

    // Message validation
    if (cleanedData.message.length < 10) {
      setMessageType('danger');
      setStatusMessage(
        'Message must contain at least 10 characters.'
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        'https://dental-care-9dtx.vercel.app/api/contact',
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
          data.message || 'Message submission failed.'
        );
      }

      setMessageType('success');
      setStatusMessage(
        'Your message has been submitted successfully!'
      );

      // Clear form after successful submission
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

    } catch (error) {
      setMessageType('danger');
      setStatusMessage(
        'Error: ' + error.message
      );

    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container py-5">

        <div className="text-center mb-5">
          <span className="text-primary fw-semibold">
            GET IN TOUCH
          </span>

          <h2 className="display-5 fw-bold mt-2">
            Contact Our Dental Clinic
          </h2>

          <p className="text-muted mt-3">
            Have questions? Our team is here to help you.
          </p>
        </div>

        <div className="row g-4">

          {/* Contact Information */}
          <div className="col-lg-5">
            <div className="bg-white rounded-4 shadow-sm p-4 h-100">

              <h4 className="fw-bold mb-4">
                Contact Information
              </h4>

              <div className="d-flex mb-4">
                <i className="bi bi-geo-alt-fill text-primary fs-3 me-3"></i>

                <div>
                  <h6 className="fw-bold">Our Location</h6>
                  <p className="text-muted mb-0">
                    Visit our dental clinic for professional care.
                  </p>
                </div>
              </div>

              <div className="d-flex mb-4">
                <i className="bi bi-telephone-fill text-primary fs-3 me-3"></i>

                <div>
                  <h6 className="fw-bold">Phone Number</h6>
                  <p className="text-muted mb-0">
                    Contact our clinic for appointments.
                  </p>
                </div>
              </div>

              <div className="d-flex mb-4">
                <i className="bi bi-envelope-fill text-primary fs-3 me-3"></i>

                <div>
                  <h6 className="fw-bold">Email Address</h6>
                  <p className="text-muted mb-0">
                    Send us your questions and inquiries.
                  </p>
                </div>
              </div>

              <div className="d-flex">
                <i className="bi bi-clock-fill text-primary fs-3 me-3"></i>

                <div>
                  <h6 className="fw-bold">Working Hours</h6>
                  <p className="text-muted mb-0">
                    Monday - Saturday
                    <br />
                    9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="bg-white rounded-4 shadow-sm p-4 h-100">

              <h4 className="fw-bold mb-4">
                Send Us a Message
              </h4>

              {statusMessage && (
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

                  {statusMessage}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label">
                      Your Name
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

                  <div className="col-md-6">
                    <label className="form-label">
                      Your Email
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

                  <div className="col-12">
                    <label className="form-label">
                      Subject
                    </label>

                    <input
                      type="text"
                      name="subject"
                      className="form-control"
                      placeholder="Enter subject"
                      value={formData.subject}
                      onChange={handleChange}
                      minLength="3"
                      maxLength="100"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">
                      Message
                    </label>

                    <textarea
                      name="message"
                      className="form-control"
                      rows="5"
                      placeholder="Write your message..."
                      value={formData.message}
                      onChange={handleChange}
                      minLength="10"
                      maxLength="1000"
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-primary rounded-pill px-4"
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? 'Sending...'
                        : 'Send Message'}

                      <i className="bi bi-send-fill ms-2"></i>
                    </button>
                  </div>

                </div>

              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
