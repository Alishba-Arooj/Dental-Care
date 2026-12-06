
function Results() {
  const results = [
    {
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
      alt: 'Whitening Result',
      treatment: 'Laser Whitening',
      result: 'Brightened 6 Shades',
      time: '60 Mins'
    },
    {
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
      alt: 'Aligner Result',
      treatment: 'Clear Aligners',
      result: 'Gap Correction',
      time: '8 Months'
    },
    {
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
      alt: 'Veneer Result',
      treatment: 'Porcelain Veneers',
      result: 'Full Restoration',
      time: '2 Visits'
    }
  ];

  return (
    <section id="results" className="py-5 bg-light">
      <div className="container py-4">

        <div className="text-center mx-auto mb-5" style={{ maxWidth: '600px' }}>
          <h6 className="text-primary text-uppercase fw-bold">
            Patient Transformations
          </h6>

          <h2 className="fw-bold display-6">
            Before & After Results
          </h2>

          <p className="text-secondary">
            Hover over each patient card to see the treatment outcome details.
          </p>
        </div>

        <div className="row g-4">

          {results.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.treatment}>

              <div className="result-card shadow-sm rounded-4 overflow-hidden position-relative">

                <img
                  src={item.image}
                  alt={item.alt}
                  className="img-fluid w-100 h-100"
                />

                <div className="result-overlay d-flex flex-column justify-content-center align-items-center text-white text-center p-3">

                  <span className="badge bg-white text-primary mb-2">
                    {item.treatment}
                  </span>

                  <h5 className="fw-bold mb-1">
                    {item.result}
                  </h5>

                  <small>
                    Treatment Time: {item.time}
                  </small>

                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Results;
