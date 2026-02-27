const complianceItems = [
  {
    title: "HIPAA-Aware Practices",
    text: "Confidentiality-focused workflows for billing, coding, claims, payment posting, and AR follow-up.",
  },
  {
    title: "Secure System Access",
    text: "Role-based access controls and client-approved systems for PHI handling.",
  },
  {
    title: "Security-Focused Environment",
    text: "Access controls, encryption-supported technologies, and monitoring practices.",
  },
  {
    title: "Risk Awareness",
    text: "Periodic internal reviews to identify operational and information-security risks.",
  },
  {
    title: "Workforce Training",
    text: "Ongoing HIPAA-aligned training for privacy responsibilities and secure data handling.",
  },
  {
    title: "BAA Readiness",
    text: "Business Associate Agreements are established when PHI access is required.",
  },
];

function Compliance() {
  return (
    <section id="hipaa" className="services compliance">
      <div className="container">
        <div className="section-header">
          <h2>HIPAA & DATA RESPONSIBILITY</h2>
          <div className="section-line">
            <span className="line"></span>
            <i className="fas fa-plus"></i>
            <span className="line"></span>
          </div>
          <p>
            Codeplus RCM supports HIPAA-aligned operations designed to safeguard
            patient and financial information through disciplined workflows and
            secure systems.
          </p>
        </div>
        <div className="compliance-grid">
          {complianceItems.map((item) => (
            <div className="compliance-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Compliance;
