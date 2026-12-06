
function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row g-4">

          <div className="col-lg-4 col-md-6">
            <h4 className="fw-bold mb-3">
              <i className="bi bi-heart-pulse-fill me-2"></i>
              ApexCare Dental
            </h4>
            <p className="text-light">
              Your journey to a healthy, radiant smile starts here.
              We are committed to providing quality dental care.
            </p>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#hero" className="text-light text-decoration-none">Home</a></li>
              <li className="mb-2"><a href="#services" className="text-light text-decoration-none">Services</a></li>
              <li className="mb-2"><a href="#about" className="text-light text-decoration-none">About</a></li>
              <li className="mb-2"><a href="#results" className="text-light text-decoration-none">Results</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Our Services</h5>
            <ul className="list-unstyled text-light">
              <li className="mb-2">General Cleaning</li>
              <li className="mb-2">Teeth Whitening</li>
              <li className="mb-2">Braces & Aligners</li>
              <li className="mb-2">Dental Implants</li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Follow Us</h5>
            <div className="d-flex gap-3 fs-4">
              <a href="#!" className="text-white"><i className="bi bi-facebook"></i></a>
              <a href="#!" className="text-white"><i className="bi bi-instagram"></i></a>
              <a href="#!" className="text-white"><i className="bi bi-twitter-x"></i></a>
              <a href="#!" className="text-white"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        <div className="text-center text-light">
          <p className="mb-0">
            © {new Date().getFullYear()} ApexCare Dental Clinic.
            All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
