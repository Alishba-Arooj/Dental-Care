
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            const response = await fetch(
                'https://dental-care-9dtx.vercel.app/api/admin/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed.');
            }

            localStorage.setItem('adminToken', data.token);

            navigate('/admin');

        } catch (err) {
            setError(err.message || 'Unable to login.');

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light p-3">

            <div className="card border-0 shadow rounded-4 w-100" style={{ maxWidth: '430px' }}>

                <div className="card-body p-4 p-md-5">

                    <div className="text-center mb-4">

                        <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                            <i className="bi bi-shield-lock-fill text-primary fs-1"></i>
                        </div>

                        <h3 className="fw-bold">Admin Login</h3>

                        <p className="text-muted">
                            Sign in to Dental Care Dashboard
                        </p>

                    </div>

                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Email Address
                            </label>

                            <input
                                type="email"
                                className="form-control form-control-lg"
                                placeholder="Enter admin email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <input
                                type="password"
                                className="form-control form-control-lg"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg w-100 rounded-pill"
                            disabled={loading}
                        >
                            {loading ? 'Signing In...' : 'Login'}
                        </button>

                    </form>

                    <div className="text-center mt-4">
                        <a href="/" className="text-decoration-none">
                            <i className="bi bi-arrow-left me-2"></i>
                            Back to Website
                        </a>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default AdminLogin;
