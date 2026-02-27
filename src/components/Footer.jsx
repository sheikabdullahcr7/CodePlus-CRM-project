function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h4>Codeplus RCM</h4>
            <p>
              Provider credentialing and revenue cycle management support built
              on structured workflows and measurable financial outcomes.
            </p>
            <p>
              <i className="fas fa-envelope"></i> partnerships@codeplusrcm.com
            </p>
            <p>
              <i className="fas fa-globe"></i> www.codeplusrcm.com
            </p>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#who-we-serve">Who We Serve</a>
              </li>
              <li>
                <a href="#core-strengths">Core Strengths</a>
              </li>
              <li>
                <a href="#hipaa">HIPAA & Compliance</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
              <li>
                <a href="#contact">Contact Us</a>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Core Services</h4>
            <div className="footer-posts">
              <div className="footer-post">
                <p>Provider Credentialing & Enrollment</p>
              </div>
              <div className="footer-post">
                <p>Eligibility & Benefits Verification</p>
              </div>
              <div className="footer-post">
                <p>Medical Coding & Billing</p>
              </div>
              <div className="footer-post">
                <p>Denial Management & AR Follow-Up</p>
              </div>
            </div>
          </div>
          <div className="footer-column">
            <h4>Get Started</h4>
            <p>
              Connect with Codeplus RCM to discuss your workflow and support
              requirements.
            </p>
            <a
              className="btn-primary"
              href="mailto:partnerships@codeplusrcm.com"
            >
              Email Our Team
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            Codeplus RCM - A structured, transparent approach to revenue cycle
            management.
          </p>
          <div className="footer-nav">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
            <a href="#hipaa">Compliance</a>
            <a href="#sitemap">Sitemap</a>
          </div>
        </div>
        <p className="footer-disclaimer">
          Codeplus RCM supports HIPAA-aligned workflows and maintains Business
          Associate Agreements where required. This website is for general
          service overview only and does not include patient data.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
