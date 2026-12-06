
function Hero() {
  return (
    <section
      id="hero"
      className="hero-section d-flex align-items-center py-5"
    >
      <div className="container">
        <div className="row align-items-center gy-4">

          {/* Left Side - Hero Text */}
          <div className="col-lg-6 hero-text-animate">

            <span className="badge bg-primary-subtle text-primary mb-3 px-3 py-2 rounded-pill fs-6 fw-semibold">
              Certified Dental Excellence
            </span>

            <h1 className="display-4 fw-bold mb-3 text-dark">
              Your Journey to a Healthy, Radiant Smile Starts Here
            </h1>

            <p className="lead text-secondary mb-4">
              Combining advanced dentistry techniques with
              patient-first care. Experience painless procedures
              tailored for your entire family.
            </p>

            <div className="d-flex flex-wrap gap-3">

              <button
                className="btn btn-primary btn-lg rounded-pill px-4"
                data-bs-toggle="modal"
                data-bs-target="#appointmentModal"
              >
                Book Appointment
              </button>

              <a
                href="#services"
                className="btn btn-outline-secondary btn-lg rounded-pill px-4"
              >
                Explore Services
              </a>

            </div>
          </div>

          {/* Right Side - Hero Image */}
          <div className="col-lg-6 text-center">

            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
              alt="ApexCare Dental Clinic"
              className="img-fluid rounded-4 shadow-lg"
            />

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
