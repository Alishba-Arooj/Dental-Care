
function Testimonials() {
  const reviews = [
    {
      name: 'Emily Rivera',
      role: 'Teeth Whitening Patient',
      review:
        'Dr. Jenkins and her team were gentle and thorough. I had severe dental anxiety, but their clear explanations put me completely at ease.'
    },
    {
      name: 'Marcus Thorne',
      role: 'Orthodontic Patient',
      review:
        'The clear aligner process was smooth, and my results exceeded expectations. Best dental clinic experience I have ever had.'
    }
  ];

  return (
    <section className="py-5">
      <div className="container py-4">

        <div className="text-center mx-auto mb-5"
          style={{ maxWidth: '600px' }}>

          <h6 className="text-primary text-uppercase fw-bold">
            Testimonials
          </h6>

          <h2 className="fw-bold display-6">
            What Our Patients Say
          </h2>

        </div>

        <div
          id="testimonialCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >

          <div className="carousel-inner">

            {reviews.map((review, index) => (
              <div
                className={`carousel-item ${index === 0 ? 'active' : ''}`}
                key={review.name}
              >

                <div
                  className="card border-0 shadow-sm p-4 p-md-5 text-center mx-auto rounded-4"
                  style={{ maxWidth: '700px' }}
                >

                  <div className="text-warning mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <i
                        className="bi bi-star-fill me-1"
                        key={star}
                      ></i>
                    ))}
                  </div>

                  <p className="fs-5 fst-italic text-secondary mb-4">
                    "{review.review}"
                  </p>

                  <h6 className="fw-bold mb-0">
                    {review.name}
                  </h6>

                  <small className="text-muted">
                    {review.role}
                  </small>

                </div>
              </div>
            ))}

          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="prev"
            aria-label="Previous review"
          >
            <span className="carousel-control-prev-icon bg-dark rounded-circle p-3"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="next"
            aria-label="Next review"
          >
            <span className="carousel-control-next-icon bg-dark rounded-circle p-3"></span>
          </button>

        </div>
      </div>
    </section>
  );
}

export default Testimonials;
