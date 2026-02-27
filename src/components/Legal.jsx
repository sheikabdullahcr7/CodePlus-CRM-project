const sitemapLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Who We Serve", href: "#who-we-serve" },
  { label: "Core Strengths", href: "#core-strengths" },
  { label: "HIPAA & Compliance", href: "#hipaa" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact Us", href: "#contact" },
];

function Legal() {
  return (
    <section id="legal" className="legal">
      <div className="container">
        <div className="section-header">
          <h2>LEGAL & PRIVACY</h2>
          <div className="section-line">
            <span className="line"></span>
            <i className="fas fa-plus"></i>
            <span className="line"></span>
          </div>
          <p>Privacy, terms, and site navigation details.</p>
        </div>
        <div className="legal-grid">
          <div className="legal-card" id="privacy">
            <h3>Privacy Policy</h3>
            <p>
              Codeplus RCM does not collect protected health information (PHI)
              through this website. Information voluntarily provided may include
              name, organization details, business email, phone contact details,
              and general business inquiries.
            </p>
            <p>
              Information is used to respond to service inquiries, communicate
              regarding potential or existing services, and maintain internal
              business records. We do not sell or distribute contact information
              to third parties for marketing purposes.
            </p>
            <p>
              This website is not intended for the transmission of patient or
              sensitive health information. PHI required for revenue cycle
              services is handled only within secure, client-authorized systems
              under appropriate agreements.
            </p>
          </div>
          <div className="legal-card" id="terms">
            <h3>Terms & Conditions</h3>
            <p>
              This website provides general information about Codeplus RCM
              services and operational capabilities. Content is for
              informational purposes only and does not establish a client
              relationship without a written agreement.
            </p>
            <p>
              Information on this site is not medical or legal advice. All
              services are governed by written agreements that define scope and
              responsibilities. Visitors should avoid sharing patient-specific
              or confidential healthcare data through public channels.
            </p>
            <p>
              All website content is the property of Codeplus RCM and may not be
              reproduced without written permission.
            </p>
          </div>
          <div className="legal-card" id="sitemap">
            <h3>Sitemap</h3>
            <ul>
              {sitemapLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Legal;
