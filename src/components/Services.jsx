
function Services() {

  const services = [
    {
      icon: 'bi-sparkles',
      title: 'General Cleaning',
      description:
        'Comprehensive tartar removal, plaque cleaning, and fluoride treatments for healthy teeth.'
    },
    {
      icon: 'bi-sun-fill',
      title: 'Teeth Whitening',
      description:
        'Safe laser whitening treatments that brighten your teeth up to 8 shades in a single session.'
    },
    {
      icon: 'bi-grid-3x3-gap-fill',
      title: 'Braces & Aligners',
      description:
        'Custom orthodontic options including traditional ceramic braces and invisible aligners.'
    },
    {
      icon: 'bi-bandaid-fill',
      title: 'Root Canal Therapy',
      description:
        'Pain-free endodontic treatments designed to restore infected teeth and prevent extraction.'
    },
    {
      icon: 'bi-shield-check',
      title: 'Dental Implants',
      description:
        'Permanent, natural-looking ceramic replacements for missing teeth with lifetime durability.'
    },
    {
      icon: 'bi-gem',
      title: 'Cosmetic Dentistry',
      description:
        'Full smile restorations using porcelain veneers, bonding, and aesthetic reshaping.'
    }
  ];

  return (
    <section id="services" className="py-5 bg-light">
      <div className="container py-4">

        <div
          className="text-center mx-auto mb-5"
          style={{ maxWidth: '600px' }}
        >
          <h6 className="text-primary text-uppercase fw-bold">
            Our Services
          </h6>

          <h2 className="fw-bold display-6">
            Comprehensive Care for Every Smile
          </h2>
        </div>

        <div className="row g-4">

          {services.map((service) => (
            <div
              className="col-md-6 col-lg-4"
              key={service.title}
            >

              <div className="card service-card h-100 border-0 shadow-sm p-4 rounded-4">

                <div className="service-icon mb-3 bg-primary-subtle text-primary rounded-circle">
                  <i className={`bi ${service.icon} fs-3`}></i>
                </div>

                <h5 className="fw-bold mb-2">
                  {service.title}
                </h5>

                <p className="text-secondary small">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="text-primary text-decoration-none fw-semibold small mt-auto"
                >
                  Learn More <i className="bi bi-arrow-right"></i>
                </a>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;
