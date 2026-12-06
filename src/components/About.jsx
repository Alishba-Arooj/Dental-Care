
function About() {
  const facilities = [
    'ADA Board Certified',
    'Digital 3D X-Ray Tech',
    'Sedation Dentistry Options',
    'Emergency Care Available'
  ];

  return (
    <section id="about" className="py-5">
      <div className="container py-4">
        <div className="row align-items-center gy-4">

          {/* Left Side */}
          <div className="col-lg-6">

            <h6 className="text-primary text-uppercase fw-bold">
              About Our Clinic
            </h6>

            <h2 className="fw-bold mb-3">
              Modern Facilities, Exceptional Dental Expertise
            </h2>

            <p className="text-secondary mb-4">
              At ApexCare Dental, we believe dental visits should
              be transparent, stress-free, and effective. Founded
              over 15 years ago, our clinic combines cutting-edge
              diagnostics with warm, personalized attention.
            </p>

            <div className="row g-3">
              {facilities.map((facility) => (
                <div
                  className="col-sm-6 d-flex align-items-center gap-2"
                  key={facility}
                >
                  <i className="bi bi-patch-check-fill text-primary fs-5"></i>

                  <span className="fw-semibold text-dark">
                    {facility}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Side - Dentist Profile */}
          <div className="col-lg-6">

            <div className="card border-0 shadow rounded-4 p-4 text-center">

              <img
                alt="Dr. Sarah Jenkins"
                className="img-fluid rounded-4 mb-3 mx-auto"
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80"
                style={{
                  maxHeight: '280px',
                  objectFit: 'cover'
                }}
              />

              <h5 className="fw-bold mb-1">
                Dr. Sarah Jenkins, DDS
              </h5>

              <p className="text-primary small mb-2">
                Lead Cosmetic & Implant Surgeon
              </p>

              <p className="text-secondary small">
                "Our goal is to give every patient the confidence
                that comes with a healthy, beautiful smile."
              </p>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
