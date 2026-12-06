
import { useState } from 'react';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((previousState) => !previousState);
  };

  return (
    <nav
      id="mainNavbar"
      className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm"
    >
      <div className="container">

        <a
          className="navbar-brand d-flex align-items-center fw-bold text-primary"
          href="#hero"
          onClick={closeMenu}
        >
          <i className="bi bi-heart-pulse-fill me-2 fs-3"></i>
          ApexCare Dental
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleMenu}
          aria-controls="navbarNav"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <a className="nav-link" href="#hero" onClick={closeMenu}>
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#services" onClick={closeMenu}>
                Services
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#about" onClick={closeMenu}>
                About
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#results" onClick={closeMenu}>
                Results
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#pricing" onClick={closeMenu}>
                Pricing
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#faq" onClick={closeMenu}>
                FAQ
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#contact" onClick={closeMenu}>
                Contact
              </a>
            </li>

            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <button
                className="btn btn-primary rounded-pill px-4"
                data-bs-toggle="modal"
                data-bs-target="#appointmentModal"
                onClick={closeMenu}
              >
                Book Appointment
              </button>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
