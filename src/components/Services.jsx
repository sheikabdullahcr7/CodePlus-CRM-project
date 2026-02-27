import serviceBg from "../assets/service-bg.jpg";

const servicesLeft = [
  {
    id: "credentialing",
    icon: "fa-id-card",
    title: "PROVIDER ENROLLMENT & CREDENTIALING",
    text: "Complete credentialing, contracting, and payer enrollment management so providers are approved and ready to bill without delays.",
  },
  {
    id: "eligibility",
    icon: "fa-clipboard-check",
    title: "ELIGIBILITY & BENEFITS VERIFICATION",
    text: "Verified coverage details that reduce denials and billing surprises.",
  },
  {
    id: "authorization",
    icon: "fa-file-signature",
    title: "REFERRAL & PRIOR AUTHORIZATION",
    text: "Efficient authorization workflows that support timely care and uninterrupted revenue flow.",
  },
  {
    id: "coding",
    icon: "fa-code",
    title: "MEDICAL CODING",
    text: "AAPC- and AHIMA-aligned coding focused on accuracy, compliance, and optimized reimbursement.",
  },
];

const servicesRight = [
  {
    id: "billing",
    icon: "fa-file-invoice-dollar",
    title: "MEDICAL BILLING & CLAIMS MANAGEMENT",
    text: "Clean claim submission, secure data handling, and disciplined billing workflows for faster payer response.",
  },
  {
    id: "payment-posting",
    icon: "fa-money-check-alt",
    title: "PAYMENT POSTING & RECONCILIATION",
    text: "Accurate posting, underpayment tracking, and detailed financial visibility.",
  },
  {
    id: "denial-management",
    icon: "fa-shield-alt",
    title: "DENIAL & REJECTION MANAGEMENT",
    text: "Root-cause analysis and structured resolution to recover revenue and prevent repeat issues.",
  },
  {
    id: "ar-followup",
    icon: "fa-sync-alt",
    title: "AR FOLLOW-UP & RECOVERY",
    text: "Consistent accounts receivable management and aged AR recovery to improve cash flow.",
  },
];

function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2>OUR CORE REVENUE CYCLE SERVICES</h2>
          <div className="section-line">
            <span className="line"></span>
            <i className="fas fa-plus"></i>
            <span className="line"></span>
          </div>
          <p>Comprehensive support across the full revenue cycle.</p>
        </div>
        <div className="services-layout">
          <div className="services-left">
            {servicesLeft.map((service) => (
              <div
                className="service-item service-card"
                key={service.title}
                id={service.id}
              >
                <div className="service-icon-circle">
                  <i className={`fas ${service.icon}`}></i>
                </div>
                <div className="service-text">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="services-center">
            <img
              className="doctor-image-placeholder"
              src={serviceBg}
              alt="Medical services"
            />
          </div>
          <div className="services-right">
            {servicesRight.map((service) => (
              <div
                className="service-item service-card"
                key={service.title}
                id={service.id}
              >
                <div className="service-icon-circle">
                  <i className={`fas ${service.icon}`}></i>
                </div>
                <div className="service-text">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
