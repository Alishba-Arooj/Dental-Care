
import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function AdminDashboard() {
    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);
    const [messages, setMessages] = useState([]);
    const [activeTab, setActiveTab] = useState('overview');

    const [loading, setLoading] = useState(true);
    const [authChecking, setAuthChecking] = useState(true);

    const [error, setError] = useState('');
    const [updatingId, setUpdatingId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [readUpdatingId, setReadUpdatingId] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');

    // Appointment Search and Filter States
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Contact Message Search and Filter States
    const [messageSearchTerm, setMessageSearchTerm] = useState('');
    const [messageReadFilter, setMessageReadFilter] = useState('All');

    const getToken = () => localStorage.getItem('adminToken');

    const handleUnauthorized = () => {
        localStorage.removeItem('adminToken');
        navigate('/admin-login', { replace: true });
    };

    // Count Unread Messages
    const unreadMessagesCount = messages.filter(
        (message) => !message.isRead
    ).length;

    // Fetch Dashboard Data
    const fetchDashboardData = useCallback(async () => {
        const token = getToken();

        if (!token) {
            handleUnauthorized();
            setAuthChecking(false);
            setLoading(false);
            return;
        }

        setLoading(true);
        setError('');

        try {
            const headers = {
                Authorization: `Bearer ${token}`
            };

            const [appointmentsResponse, messagesResponse] =
                await Promise.all([
                    fetch('https://dental-care-9dtx.vercel.app/api/appointments', { headers }),
                    fetch('https://dental-care-9dtx.vercel.app/api/contact', { headers })
                ]);

            if (
                appointmentsResponse.status === 401 ||
                appointmentsResponse.status === 403 ||
                messagesResponse.status === 401 ||
                messagesResponse.status === 403
            ) {
                handleUnauthorized();
                return;
            }

            if (!appointmentsResponse.ok || !messagesResponse.ok) {
                throw new Error('Failed to load dashboard data.');
            }

            const appointmentsData = await appointmentsResponse.json();
            const messagesData = await messagesResponse.json();

            setAppointments(appointmentsData);
            setMessages(messagesData);

        } catch (err) {
            setError(err.message || 'Something went wrong.');

        } finally {
            setLoading(false);
            setAuthChecking(false);
        }
    }, [navigate]);

    // Search and Filter Appointments
    const filteredAppointments = appointments.filter((appointment) => {
        const search = searchTerm.toLowerCase().trim();

        const matchesSearch =
            appointment.name?.toLowerCase().includes(search) ||
            appointment.email?.toLowerCase().includes(search);

        const matchesStatus =
            statusFilter === 'All' ||
            (appointment.status || 'Pending') === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // Search and Filter Contact Messages
    const filteredMessages = messages.filter((message) => {
        const search = messageSearchTerm.toLowerCase().trim();

        const matchesSearch =
            message.name?.toLowerCase().includes(search) ||
            message.email?.toLowerCase().includes(search) ||
            message.subject?.toLowerCase().includes(search);

        const matchesReadStatus =
            messageReadFilter === 'All' ||
            (messageReadFilter === 'Read' && message.isRead === true) ||
            (messageReadFilter === 'Unread' && !message.isRead);

        return matchesSearch && matchesReadStatus;
    });

    // Update Appointment Status
    const updateAppointmentStatus = async (id, status) => {
        const token = getToken();

        if (!token) {
            handleUnauthorized();
            return;
        }

        setUpdatingId(id);
        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch(
                `https://dental-care-9dtx.vercel.app/api/appointments/${id}/status`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ status })
                }
            );

            if (response.status === 401 || response.status === 403) {
                handleUnauthorized();
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Status update failed');
            }

            setAppointments((previous) =>
                previous.map((appointment) =>
                    appointment._id === id
                        ? { ...appointment, status: data.appointment.status }
                        : appointment
                )
            );

            setSuccessMessage('Appointment status updated successfully!');

        } catch (err) {
            setError(err.message || 'Unable to update appointment.');

        } finally {
            setUpdatingId(null);
        }
    };

    // Delete Appointment
    const deleteAppointment = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this appointment? This action cannot be undone.'
        );

        if (!confirmDelete) return;

        const token = getToken();

        if (!token) {
            handleUnauthorized();
            return;
        }

        setDeletingId(id);
        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch(
                `https://dental-care-9dtx.vercel.app/api/appointments/${id}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.status === 401 || response.status === 403) {
                handleUnauthorized();
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Appointment deletion failed');
            }

            setAppointments((previous) =>
                previous.filter((appointment) => appointment._id !== id)
            );

            setSuccessMessage('Appointment deleted successfully!');

        } catch (err) {
            setError(err.message || 'Unable to delete appointment.');

        } finally {
            setDeletingId(null);
        }
    };

    // Update Contact Message Read/Unread Status
    const updateMessageReadStatus = async (id, isRead) => {
        const token = getToken();

        if (!token) {
            handleUnauthorized();
            return;
        }

        setReadUpdatingId(id);
        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch(
                `https://dental-care-9dtx.vercel.app/api/contact/${id}/read-status`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ isRead })
                }
            );

            if (response.status === 401 || response.status === 403) {
                handleUnauthorized();
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Message status update failed'
                );
            }

            setMessages((previous) =>
                previous.map((message) =>
                    message._id === id
                        ? {
                            ...message,
                            isRead: data.contactMessage.isRead
                        }
                        : message
                )
            );

            setSuccessMessage(
                isRead
                    ? 'Message marked as read!'
                    : 'Message marked as unread!'
            );

        } catch (err) {
            setError(err.message || 'Unable to update message status.');

        } finally {
            setReadUpdatingId(null);
        }
    };

    // Delete Contact Message
    const deleteContactMessage = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this contact message? This action cannot be undone.'
        );

        if (!confirmDelete) return;

        const token = getToken();

        if (!token) {
            handleUnauthorized();
            return;
        }

        setDeletingId(id);
        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch(
                `https://dental-care-9dtx.vercel.app/api/contact/${id}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.status === 401 || response.status === 403) {
                handleUnauthorized();
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Message deletion failed');
            }

            setMessages((previous) =>
                previous.filter((message) => message._id !== id)
            );

            setSuccessMessage('Contact message deleted successfully!');

        } catch (err) {
            setError(err.message || 'Unable to delete message.');

        } finally {
            setDeletingId(null);
        }
    };

    // Admin Logout
    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/admin-login', { replace: true });
    };

    // Authentication Check
    useEffect(() => {
        if (!getToken()) {
            navigate('/admin-login', { replace: true });
            setAuthChecking(false);
            setLoading(false);
            return;
        }

        fetchDashboardData();
    }, [fetchDashboardData, navigate]);

    const getStatusClass = (status) => {
        switch (status) {
            case 'Confirmed':
                return 'bg-success';
            case 'Completed':
                return 'bg-primary';
            case 'Cancelled':
                return 'bg-danger';
            default:
                return 'bg-warning text-dark';
        }
    };

    if (authChecking) {
        return (
            <div className="min-vh-100 d-flex justify-content-center align-items-center">
                <div className="spinner-border text-primary"></div>
            </div>
        );
    }

    return (
        <div className="min-vh-100 bg-light">

            {/* Header */}
            <nav className="navbar bg-white shadow-sm px-3 px-md-5 py-3">
                <div className="container-fluid">
                    <Link to="/" className="navbar-brand fw-bold fs-4 text-primary">
                        <i className="bi bi-heart-pulse-fill me-2"></i>
                        Dental Care
                    </Link>

                    <div className="d-flex align-items-center gap-2 gap-md-3">
                        <span className="fw-semibold text-dark d-none d-sm-inline">
                            <i className="bi bi-person-circle me-2"></i>
                            Admin Panel
                        </span>

                        <Link to="/" className="btn btn-outline-primary btn-sm rounded-pill">
                            Visit Website
                        </Link>

                        <button className="btn btn-danger btn-sm rounded-pill" onClick={handleLogout}>
                            <i className="bi bi-box-arrow-right me-1"></i>
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <div className="container-fluid px-3 px-md-5 py-4">

                {/* Heading */}
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
                    <div>
                        <h2 className="fw-bold mb-1">Dashboard Overview</h2>
                        <p className="text-muted mb-0">
                            Welcome to your Dental Care management panel.
                        </p>
                    </div>

                    <button
                        className="btn btn-primary rounded-pill px-4"
                        onClick={fetchDashboardData}
                        disabled={loading || updatingId !== null || deletingId !== null || readUpdatingId !== null}
                    >
                        <i className="bi bi-arrow-clockwise me-2"></i>
                        {loading ? 'Loading...' : 'Refresh Data'}
                    </button>
                </div>

                {error && (
                    <div className="alert alert-danger alert-dismissible fade show">
                        {error}
                        <button type="button" className="btn-close" onClick={() => setError('')}></button>
                    </div>
                )}

                {successMessage && (
                    <div className="alert alert-success alert-dismissible fade show">
                        <i className="bi bi-check-circle-fill me-2"></i>
                        {successMessage}
                        <button type="button" className="btn-close" onClick={() => setSuccessMessage('')}></button>
                    </div>
                )}

                {/* Statistics */}
                <div className="row g-4 mb-4">
                    {[
                        {
                            title: 'Total Appointments',
                            value: appointments.length,
                            icon: 'bi-calendar-check',
                            color: 'primary'
                        },
                        {
                            title: 'Contact Messages',
                            value: messages.length,
                            icon: 'bi-envelope',
                            color: 'success'
                        },
                        {
                            title: 'Unread Messages',
                            value: unreadMessagesCount,
                            icon: 'bi-envelope-exclamation',
                            color: 'danger'
                        },
                        {
                            title: 'Total Records',
                            value: appointments.length + messages.length,
                            icon: 'bi-database',
                            color: 'warning'
                        }
                    ].map((item) => (
                        <div className="col-md-6 col-xl-3" key={item.title}>
                            <div className="card border-0 shadow-sm rounded-4 h-100">
                                <div className="card-body p-4 d-flex justify-content-between align-items-center">
                                    <div>
                                        <p className="text-muted mb-2">{item.title}</p>
                                        <h2 className="fw-bold mb-0">
                                            {loading ? '...' : item.value}
                                        </h2>
                                    </div>
                                    <div className={`bg-${item.color} bg-opacity-10 rounded-4 p-3`}>
                                        <i className={`bi ${item.icon} text-${item.color} fs-2`}></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-header bg-white border-0 p-3 p-md-4">
                        <div className="d-flex flex-wrap gap-2">
                            {[
                                { id: 'overview', label: 'Overview', icon: 'bi-grid' },
                                { id: 'appointments', label: 'Appointments', icon: 'bi-calendar-check' },
                                { id: 'messages', label: 'Messages', icon: 'bi-envelope' }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    className={`btn rounded-pill px-4 ${
                                        activeTab === tab.id ? 'btn-primary' : 'btn-outline-primary'
                                    }`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    <i className={`bi ${tab.icon} me-2`}></i>
                                    {tab.label}
                                    {tab.id === 'messages' && unreadMessagesCount > 0 && (
                                        <span className="badge bg-danger ms-2">
                                            {unreadMessagesCount}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="card-body p-3 p-md-4">
                        {loading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-primary"></div>
                                <p className="text-muted mt-3">Loading dashboard data...</p>
                            </div>
                        ) : error && appointments.length === 0 && messages.length === 0 ? (
                            <p className="text-danger text-center py-4">
                                Unable to load data. Please refresh.
                            </p>
                        ) : (
                            <>
                                {/* Overview */}
                                {activeTab === 'overview' && (
                                    <div>
                                        <h5 className="fw-bold mb-3">Recent Appointments</h5>

                                        {appointments.length === 0 ? (
                                            <p className="text-muted">No appointments available.</p>
                                        ) : (
                                            <div className="table-responsive">
                                                <table className="table table-hover align-middle">
                                                    <thead className="table-light">
                                                        <tr>
                                                            <th>Patient</th>
                                                            <th>Service</th>
                                                            <th>Date</th>
                                                            <th>Time</th>
                                                            <th>Status</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {appointments.slice(0, 5).map((appointment) => (
                                                            <tr key={appointment._id}>
                                                                <td>{appointment.name}</td>
                                                                <td>{appointment.service}</td>
                                                                <td>{appointment.date}</td>
                                                                <td>{appointment.time}</td>
                                                                <td>
                                                                    <span className={`badge ${getStatusClass(appointment.status || 'Pending')}`}>
                                                                        {appointment.status || 'Pending'}
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}

                                        <h5 className="fw-bold mt-4 mb-3">Message Summary</h5>
                                        <p className="mb-1">
                                            Total Messages: <strong>{messages.length}</strong>
                                        </p>
                                        <p className="mb-0">
                                            Unread Messages: <strong className="text-danger">{unreadMessagesCount}</strong>
                                        </p>
                                    </div>
                                )}

                                {/* Appointments */}
                                {activeTab === 'appointments' && (
                                    <div>
                                        <h5 className="fw-bold mb-3">Manage Appointments</h5>

                                        <div className="row g-3 mb-4">
                                            <div className="col-md-7">
                                                <label className="form-label fw-semibold">
                                                    Search Patient
                                                </label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-white">
                                                        <i className="bi bi-search"></i>
                                                    </span>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Search by patient name or email..."
                                                        value={searchTerm}
                                                        onChange={(e) => setSearchTerm(e.target.value)}
                                                    />
                                                </div>
                                            </div>

                                            <div className="col-md-5">
                                                <label className="form-label fw-semibold">
                                                    Filter by Status
                                                </label>
                                                <select
                                                    className="form-select"
                                                    value={statusFilter}
                                                    onChange={(e) => setStatusFilter(e.target.value)}
                                                >
                                                    <option value="All">All Appointments</option>
                                                    <option value="Pending">Pending</option>
                                                    <option value="Confirmed">Confirmed</option>
                                                    <option value="Completed">Completed</option>
                                                    <option value="Cancelled">Cancelled</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                                            <small className="text-muted">
                                                Showing {filteredAppointments.length} of {appointments.length} appointments
                                            </small>

                                            <button
                                                className="btn btn-outline-secondary btn-sm rounded-pill"
                                                onClick={() => {
                                                    setSearchTerm('');
                                                    setStatusFilter('All');
                                                }}
                                            >
                                                <i className="bi bi-arrow-counterclockwise me-1"></i>
                                                Clear Filters
                                            </button>
                                        </div>

                                        {filteredAppointments.length === 0 ? (
                                            <div className="text-center py-5">
                                                <i className="bi bi-search fs-1 text-muted"></i>
                                                <p className="text-muted mt-3 mb-0">
                                                    No appointments match your search or filter.
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="table-responsive">
                                                <table className="table table-hover align-middle">
                                                    <thead className="table-light">
                                                        <tr>
                                                            <th>Patient Name</th>
                                                            <th>Email</th>
                                                            <th>Phone</th>
                                                            <th>Service</th>
                                                            <th>Date</th>
                                                            <th>Time</th>
                                                            <th>Status</th>
                                                            <th>Update Status</th>
                                                            <th>Action</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {filteredAppointments.map((appointment) => (
                                                            <tr key={appointment._id}>
                                                                <td>{appointment.name}</td>
                                                                <td>{appointment.email}</td>
                                                                <td>{appointment.phone}</td>
                                                                <td>{appointment.service}</td>
                                                                <td>{appointment.date}</td>
                                                                <td>{appointment.time}</td>
                                                                <td>
                                                                    <span className={`badge ${getStatusClass(appointment.status || 'Pending')}`}>
                                                                        {appointment.status || 'Pending'}
                                                                    </span>
                                                                </td>
                                                                <td style={{ minWidth: '160px' }}>
                                                                    <select
                                                                        className="form-select form-select-sm"
                                                                        value={appointment.status || 'Pending'}
                                                                        disabled={updatingId === appointment._id || deletingId === appointment._id}
                                                                        onChange={(e) => updateAppointmentStatus(appointment._id, e.target.value)}
                                                                    >
                                                                        <option value="Pending">Pending</option>
                                                                        <option value="Confirmed">Confirmed</option>
                                                                        <option value="Completed">Completed</option>
                                                                        <option value="Cancelled">Cancelled</option>
                                                                    </select>
                                                                    {updatingId === appointment._id && (
                                                                        <small className="text-primary">Updating...</small>
                                                                    )}
                                                                </td>
                                                                <td style={{ minWidth: '110px' }}>
                                                                    <button
                                                                        className="btn btn-danger btn-sm rounded-pill"
                                                                        onClick={() => deleteAppointment(appointment._id)}
                                                                        disabled={deletingId === appointment._id}
                                                                    >
                                                                        <i className="bi bi-trash me-1"></i>
                                                                        {deletingId === appointment._id ? 'Deleting...' : 'Delete'}
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Contact Messages */}
                                {activeTab === 'messages' && (
                                    <div>
                                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                                            <h5 className="fw-bold mb-0">Manage Contact Messages</h5>
                                            <span className="badge bg-danger fs-6">
                                                {unreadMessagesCount} Unread
                                            </span>
                                        </div>

                                        {/* Message Search and Filter */}
                                        <div className="row g-3 mb-4">
                                            <div className="col-md-7">
                                                <label className="form-label fw-semibold">
                                                    Search Messages
                                                </label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-white">
                                                        <i className="bi bi-search"></i>
                                                    </span>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Search by name, email or subject..."
                                                        value={messageSearchTerm}
                                                        onChange={(e) => setMessageSearchTerm(e.target.value)}
                                                    />
                                                </div>
                                            </div>

                                            <div className="col-md-5">
                                                <label className="form-label fw-semibold">
                                                    Filter by Read Status
                                                </label>
                                                <select
                                                    className="form-select"
                                                    value={messageReadFilter}
                                                    onChange={(e) => setMessageReadFilter(e.target.value)}
                                                >
                                                    <option value="All">All Messages</option>
                                                    <option value="Read">Read Messages</option>
                                                    <option value="Unread">Unread Messages</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                                            <small className="text-muted">
                                                Showing {filteredMessages.length} of {messages.length} messages
                                            </small>

                                            <button
                                                className="btn btn-outline-secondary btn-sm rounded-pill"
                                                onClick={() => {
                                                    setMessageSearchTerm('');
                                                    setMessageReadFilter('All');
                                                }}
                                            >
                                                <i className="bi bi-arrow-counterclockwise me-1"></i>
                                                Clear Filters
                                            </button>
                                        </div>

                                        {filteredMessages.length === 0 ? (
                                            <div className="text-center py-5">
                                                <i className="bi bi-envelope-open fs-1 text-muted"></i>
                                                <p className="text-muted mt-3 mb-0">
                                                    No messages match your search or filter.
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="table-responsive">
                                                <table className="table table-hover align-middle">
                                                    <thead className="table-light">
                                                        <tr>
                                                            <th>Name</th>
                                                            <th>Email</th>
                                                            <th>Subject</th>
                                                            <th>Message</th>
                                                            <th>Read Status</th>
                                                            <th>Action</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {filteredMessages.map((message) => (
                                                            <tr
                                                                key={message._id}
                                                                className={!message.isRead ? 'table-warning' : ''}
                                                            >
                                                                <td>{message.name}</td>
                                                                <td>{message.email}</td>
                                                                <td>{message.subject}</td>
                                                                <td style={{ minWidth: '220px' }}>
                                                                    {message.message}
                                                                </td>
                                                                <td style={{ minWidth: '120px' }}>
                                                                    {message.isRead ? (
                                                                        <span className="badge bg-success">
                                                                            <i className="bi bi-check-circle me-1"></i>
                                                                            Read
                                                                        </span>
                                                                    ) : (
                                                                        <span className="badge bg-warning text-dark">
                                                                            <i className="bi bi-envelope me-1"></i>
                                                                            Unread
                                                                        </span>
                                                                    )}
                                                                </td>
                                                                <td style={{ minWidth: '190px' }}>
                                                                    <div className="d-flex flex-column gap-2">
                                                                        <button
                                                                            className={`btn btn-sm rounded-pill ${
                                                                                message.isRead
                                                                                    ? 'btn-outline-warning'
                                                                                    : 'btn-success'
                                                                            }`}
                                                                            onClick={() =>
                                                                                updateMessageReadStatus(
                                                                                    message._id,
                                                                                    !message.isRead
                                                                                )
                                                                            }
                                                                            disabled={
                                                                                readUpdatingId === message._id ||
                                                                                deletingId === message._id
                                                                            }
                                                                        >
                                                                            <i className={`bi ${
                                                                                message.isRead
                                                                                    ? 'bi-envelope'
                                                                                    : 'bi-check-circle'
                                                                            } me-1`}></i>
                                                                            {readUpdatingId === message._id
                                                                                ? 'Updating...'
                                                                                : message.isRead
                                                                                    ? 'Mark as Unread'
                                                                                    : 'Mark as Read'
                                                                            }
                                                                        </button>

                                                                        <button
                                                                            className="btn btn-danger btn-sm rounded-pill"
                                                                            onClick={() =>
                                                                                deleteContactMessage(message._id)
                                                                            }
                                                                            disabled={
                                                                                deletingId === message._id ||
                                                                                readUpdatingId === message._id
                                                                            }
                                                                        >
                                                                            <i className="bi bi-trash me-1"></i>
                                                                            {deletingId === message._id
                                                                                ? 'Deleting...'
                                                                                : 'Delete'
                                                                            }
                                                                        </button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>

                <p className="text-center text-muted mt-4 small">
                    © 2026 Dental Care Admin Dashboard
                </p>
            </div>
        </div>
    );
}

export default AdminDashboard;
