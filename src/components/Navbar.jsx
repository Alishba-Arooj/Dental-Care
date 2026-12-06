
import { useEffect } from 'react';
import { Collapse } from 'bootstrap';

function Navbar() {

  useEffect(() => {
    const navbar = document.getElementById('navbarNav');

    if (!navbar) return;

    const closeNavbar = () => {
      if (window.innerWidth < 992) {
        const collapse = Collapse.getOrCreateInstance(navbar);
        collapse.hide();
      }
    };

    const navLinks = navbar.querySelectorAll('.nav-link');

    navLinks.forEach((link) => {
      link.addEventListener('click', closeNavbar);
    });

    return () => {
      navLinks.forEach((link) => {
        link.removeEventListener('click', closeNavbar);
      });
    };
  }, []);

  return (
    <nav
      id="mainNavbar"
      className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm"
    >
      <div className="container">

        <a
          className="navbar-brand d-flex align-items-center fw-bold text-primary"
          href="#hero"
        >
          <i className="bi bi-heart-pulse-fill me-2 fs-3"></i>
          ApexCare Dental
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <a className="nav-link" href="#hero">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#services">Services</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#results">Results</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#pricing">Pricing</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#faq">FAQ</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#contact">Contact</a>
            </li>

            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <button
                className="btn btn-primary rounded-pill px-4"
                data-bs-toggle="modal"
                data-bs-target="#appointmentModal"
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
