const leftFeatures = [
  "Protect. Optimize. Grow. Revenue.",
  "Accuracy first.",
  "Transparency always.",
];

const rightFeatures = [
  "Excellence in every step.",
  "Compliance-focused workflows.",
  "Measurable financial outcomes.",
];

function WhyChooseUs() {
  return (
    <section id="about" className="why-choose-us">
      <div className="container">
        <div className="why-content">
          <div className="why-left">
            <h2>ABOUT CODEPLUS RCM</h2>
            <div className="section-line-white">
              <span className="line"></span>
              <i className="fas fa-heartbeat"></i>
              <span className="line"></span>
            </div>
            <p>
              Codeplus RCM is built on more than 24 years of combined US revenue
              cycle experience supporting healthcare organizations across
              multiple specialties and care settings.
            </p>
            <p>
              We transform deep operational knowledge into structured,
              high-precision revenue cycle support, helping practices reduce
              administrative burden, accelerate reimbursements, and maintain
              consistent financial performance.
            </p>
            <div className="why-features-grid">
              <div className="why-features-column">
                {leftFeatures.map((feature) => (
                  <div className="why-feature-item" key={feature}>
                    <i className="fas fa-check-square"></i>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <div className="why-features-column">
                {rightFeatures.map((feature) => (
                  <div className="why-feature-item" key={feature}>
                    <i className="fas fa-check-square"></i>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="why-right">
            <div className="opening-hours">
              <h3>
                <i className="fas fa-handshake"></i> Connect with Codeplus RCM
              </h3>
              <div className="hours-list">
                <div className="hours-item">
                  <span>Service inquiries</span>
                  <span>partnerships@codeplusrcm.com</span>
                </div>
                <div className="hours-item">
                  <span>Website</span>
                  <span>www.codeplusrcm.com</span>
                </div>
                <div className="hours-item">
                  <span>Support coverage</span>
                  <span>Nationwide</span>
                </div>
              </div>
            </div>
            <div className="need-help">
              <h3>
                <i className="fas fa-shield-alt"></i> HIPAA-Aligned Operations
              </h3>
              <p>
                BAA-supported workflows, credentialing-first execution, and
                disciplined processes that protect revenue and patient data.
              </p>
              <button className="btn-primary">Discuss Your Workflow</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
