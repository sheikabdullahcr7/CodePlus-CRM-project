import { useEffect, useRef, useState } from "react";

const heroSlides = [
  {
    title:
      "Provider Credentialing & Revenue Cycle Specialists for Healthcare Organizations",
    subhead:
      "Revenue Cycle Management Built on 24 Years of Real Healthcare Experience.",
    text: "Codeplus RCM delivers precision-driven revenue cycle management for US healthcare organizations, from credentialing to accounts receivable recovery, with structured execution, compliance-focused workflows, and measurable financial outcomes.",
    tagline:
      "HIPAA-aligned operations - BAA-supported workflows - Credentialing-first - Nationwide support",
    cta: "Connect with Codeplus RCM",
  },
];

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const intervalRef = useRef(null);

  const startAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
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
      setActiveSlide(heroSlides.length - 1);
      return;
    }
    if (index >= heroSlides.length) {
      setActiveSlide(0);
      return;
    }
    setActiveSlide(index);
  };

  return (
    <section
      id="home"
      className="hero"
      onMouseEnter={stopAutoPlay}
      onMouseLeave={startAutoPlay}
    >
      <div className="hero-slider">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.title}
            className={`hero-slide ${index === activeSlide ? "active" : ""}`.trim()}
          >
            <div className="hero-content">
              <h1>{slide.title}</h1>
              <p className="hero-subheadline">{slide.subhead}</p>
              <p>{slide.text}</p>
              <p className="hero-tagline">{slide.tagline}</p>
              <button className="btn-primary">{slide.cta}</button>
            </div>
          </div>
        ))}
      </div>
      <button
        className="hero-nav prev"
        onClick={() => goToSlide(activeSlide - 1)}
      >
        <i className="fas fa-chevron-left"></i>
      </button>
      <button
        className="hero-nav next"
        onClick={() => goToSlide(activeSlide + 1)}
      >
        <i className="fas fa-chevron-right"></i>
      </button>
      <div className="hero-dots">
        {heroSlides.map((_, index) => (
          <span
            key={`dot-${index}`}
            className={`dot ${index === activeSlide ? "active" : ""}`.trim()}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </section>
  );
}

export default Hero;
