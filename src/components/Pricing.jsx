
function Pricing() {
  const plans = [
    {
      name: 'Basic Checkup',
      price: '49',
      description: 'Essential dental care for maintaining a healthy smile.',
      features: [
        'Complete Dental Examination',
        'Basic Teeth Cleaning',
        'Oral Health Assessment',
        'Personalized Consultation',
      ],
      popular: false,
    },
    {
      name: 'Standard',
      price: '99',
      description: 'Complete dental care for your everyday needs.',
      features: [
        'Everything in Basic',
        'Professional Teeth Whitening',
        'Digital Dental X-Ray',
        'Gum Health Assessment',
        'Follow-up Consultation',
      ],
      popular: true,
    },
    {
      name: 'Premium',
      price: '199',
      description: 'Advanced dental care for a confident smile.',
      features: [
        'Everything in Standard',
        'Cosmetic Dental Consultation',
        'Advanced Oral Examination',
        'Personalized Treatment Plan',
        'Priority Appointment Booking',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-5">
      <div className="container py-5">

        <div className="text-center mb-5">
          <span className="text-primary fw-semibold">
            OUR PRICING
          </span>

          <h2 className="display-5 fw-bold mt-2">
            Affordable Dental Care Plans
          </h2>

          <p className="text-muted mt-3">
            Choose a dental care plan that suits your needs.
          </p>
        </div>

        <div className="row g-4 justify-content-center">

          {plans.map((plan, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div
                className={`card h-100 shadow-sm border-0 rounded-4 p-4 ${
                  plan.popular ? 'border border-primary border-2' : ''
                }`}
              >

                {plan.popular && (
                  <span className="badge bg-primary align-self-center mb-3">
                    MOST POPULAR
                  </span>
                )}

                <div className="text-center">

                  <h3 className="fw-bold">
                    {plan.name}
                  </h3>

                  <p className="text-muted">
                    {plan.description}
                  </p>

                  <h2 className="display-4 fw-bold text-primary my-4">
                    ${plan.price}
                  </h2>

                  <hr />

                </div>

                <ul className="list-unstyled my-3">

                  {plan.features.map((feature, i) => (
                    <li className="mb-3" key={i}>
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      {feature}
                    </li>
                  ))}

                </ul>

                <div className="mt-auto text-center">
                  <a
                    href="#appointmentModal"
                    data-bs-toggle="modal"
                    className={`btn ${
                      plan.popular ? 'btn-primary' : 'btn-outline-primary'
                    } rounded-pill px-4 py-2 w-100`}
                  >
                    Book Appointment
                  </a>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Pricing;
