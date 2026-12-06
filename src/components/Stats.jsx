
import { useEffect, useState } from 'react';

function Stats() {
  const stats = [
    { value: 5000, label: 'Happy Patients', suffix: '+' },
    { value: 15, label: 'Years Experience', suffix: '+' },
    { value: 98, label: 'Patient Satisfaction', suffix: '%' },
    { value: 12, label: 'Dental Specialists', suffix: '+' }
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 1800;
    const intervalTime = 20;
    const steps = duration / intervalTime;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;

      setCounts(
        stats.map((stat) =>
          Math.min(
            Math.round((stat.value * currentStep) / steps),
            stat.value
          )
        )
      );

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="stats-section py-5 bg-primary text-white">
      <div className="container">
        <div className="row text-center gy-4">

          {stats.map((stat, index) => (
            <div className="col-6 col-lg-3" key={stat.label}>
              <h2 className="display-5 fw-bold">
                {counts[index].toLocaleString()}
                {stat.suffix}
              </h2>

              <p className="mb-0 fs-6">
                {stat.label}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Stats;
