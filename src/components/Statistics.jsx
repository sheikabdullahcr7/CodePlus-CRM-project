import { useEffect } from "react";

const stats = [
  { icon: "fa-award", label: "YEARS EXPERIENCE", target: 24 },
  { icon: "fa-sitemap", label: "CORE SERVICES", target: 8 },
  { icon: "fa-stethoscope", label: "SPECIALTIES SUPPORTED", target: 10 },
  { icon: "fa-globe", label: "NATIONWIDE SUPPORT", target: 50 },
];

function Statistics() {
  useEffect(() => {
    const statNumbers = document.querySelectorAll(".stat-number");
    let statsAnimated = false;

    const animateStats = () => {
      if (statsAnimated) return;

      statNumbers.forEach((stat) => {
        const target = parseInt(stat.getAttribute("data-target"), 10);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
          current += increment;
          if (current < target) {
            stat.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
          } else {
            stat.textContent = target;
          }
        };

        updateCounter();
      });

      statsAnimated = true;
    };

    const statisticsSection = document.querySelector(".statistics");
    if (!statisticsSection) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateStats();
          }
        });
      },
      { threshold: 0.5 },
    );

    observer.observe(statisticsSection);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section className="statistics" id="core-stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <i className={`fas ${stat.icon}`}></i>
              <h3 className="stat-number" data-target={stat.target}>
                0
              </h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Statistics;
