
function FAQ() {
  const questions = [
    {
      question: 'How often should I visit the dentist?',
      answer:
        'We recommend visiting your dentist every six months for a regular checkup and professional cleaning.',
    },
    {
      question: 'Is teeth whitening safe?',
      answer:
        'Professional teeth whitening is generally safe when performed under the supervision of a qualified dental professional.',
    },
    {
      question: 'Do you accept dental insurance?',
      answer:
        'Please contact our clinic to confirm available insurance options and payment arrangements.',
    },
    {
      question: 'What should I do in a dental emergency?',
      answer:
        'Contact our clinic as soon as possible so our team can guide you and arrange an appointment.',
    },
    {
      question: 'Do you provide braces and clear aligners?',
      answer:
        'Yes, we offer orthodontic treatment options, including traditional braces and clear aligners.',
    },
  ];

  return (
    <section id="faq" className="py-5">
      <div className="container py-5">

        <div className="text-center mb-5">
          <span className="text-primary fw-semibold">
            HAVE QUESTIONS?
          </span>

          <h2 className="display-5 fw-bold mt-2">
            Frequently Asked Questions
          </h2>

          <p className="text-muted mt-3">
            Find answers to common questions about our dental services.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-9">

            <div className="accordion" id="faqAccordion">

              {questions.map((item, index) => (
                <div className="accordion-item mb-3 border rounded-3" key={index}>

                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${
                        index !== 0 ? 'collapsed' : ''
                      }`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#faq${index}`}
                      aria-expanded={index === 0}
                      aria-controls={`faq${index}`}
                    >
                      {item.question}
                    </button>
                  </h2>

                  <div
                    id={`faq${index}`}
                    className={`accordion-collapse collapse ${
                      index === 0 ? 'show' : ''
                    }`}
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body text-muted">
                      {item.answer}
                    </div>
                  </div>

                </div>
              ))}

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default FAQ;
