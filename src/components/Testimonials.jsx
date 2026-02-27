import { useEffect, useRef, useState } from "react";
import patientOne from "../assets/patient-1.jpg";
import patientTwo from "../assets/patient-2.jpg";

const strengthSlides = [
  [
    {
      name: "Proven Leadership with Strategic Vision",
      role: "Core Strength",
      text: "Leadership brings over two decades of applied RCM experience, turning complex challenges into clear, actionable strategies that improve cash flow and compliance.",
      image: patientOne,
    },
    {
      name: "End-to-End Revenue Cycle Mastery",
      role: "Core Strength",
      text: "Complete visibility across patient access, billing, and reimbursement reduces revenue leakage and improves predictability.",
      image: patientTwo,
    },
    {
      name: "Specialty-Focused Coding Excellence",
      role: "Core Strength",
      text: "AAPC- and AHIMA-aligned coding supports documentation accuracy, cleaner claims, and reduced denials.",
      image: patientOne,
    },
    {
      name: "Precision Credentialing & Enrollment",
      role: "Core Strength",
      text: "Accurate credentialing and payer enrollment activate providers faster and prevent billing delays.",
      image: patientTwo,
    },
  ],
  [
    {
      name: "Advanced AR & Aged AR Recovery",
      role: "Core Strength",
      text: "Targeted payer strategies resolve complex denials and recover revenue that is often left unworked.",
      image: patientOne,
    },
    {
      name: "Patient Access Accuracy",
      role: "Core Strength",
      text: "Front-end precision in eligibility, referrals, and authorizations reduces rework and denials.",
      image: patientTwo,
    },
    {
      name: "Structured, Quality-Driven Execution",
      role: "Core Strength",
      text: "Disciplined processes with multi-level QA checks deliver reliable financial outcomes.",
      image: patientOne,
    },
  ],
];

function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0);
  const intervalRef = useRef(null);

  const startAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setActiveSlide((current) => (current + 1) % strengthSlides.length);
    }, 5000);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  const goToSlide = (index) => {
    if (index < 0) {
      setActiveSlide(strengthSlides.length - 1);
      return;
    }
    if (index >= strengthSlides.length) {
      setActiveSlide(0);
      return;
    }
    setActiveSlide(index);
  };

  return (
    <section
      id="core-strengths"
      className="testimonials"
      onMouseEnter={stopAutoPlay}
      onMouseLeave={startAutoPlay}
    >
      <div className="container">
        <div className="section-header">
          <h2>CORE STRENGTHS</h2>
          <div className="section-line">
            <span className="line"></span>
            <i className="fas fa-plus"></i>
            <span className="line"></span>
          </div>
          <p>
            Built on more than 24 years of hands-on US revenue cycle experience,
            our strengths deliver predictable revenue performance.
          </p>
        </div>
        <div className="testimonials-carousel">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={() => goToSlide(activeSlide - 1)}
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <div className="testimonials-wrapper">
            {strengthSlides.map((group, index) => (
              <div
                key={`testimonial-group-${index}`}
                className={`testimonials-grid ${
                  index === activeSlide ? "active" : ""
                }`.trim()}
              >
                {group.map((testimonial) => (
                  <div
                    className="testimonial-card testimonial-slide"
                    key={testimonial.name}
                  >
                    <div className="testimonial-image">
                      <img
                        className="testimonial-img-placeholder"
                        src={testimonial.image}
                        alt={testimonial.name}
                        style={{ height: "100px", width: "100px" }}
                      />
                    </div>
                    <h4>{testimonial.name}</h4>
                    <p className="testimonial-role">{testimonial.role}</p>
                    <p className="testimonial-text">{testimonial.text}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={() => goToSlide(activeSlide + 1)}
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
        <div className="testimonial-indicators">
          {strengthSlides.map((_, index) => (
            <span
              key={`testimonial-indicator-${index}`}
              className={`indicator ${
                index === activeSlide ? "active" : ""
              }`.trim()}
              onClick={() => goToSlide(index)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
