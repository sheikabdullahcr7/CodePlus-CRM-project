const faqItems = [
  {
    question: "What services does Codeplus RCM provide?",
    answer:
      "End-to-end RCM support including credentialing, enrollment, eligibility verification, authorizations, medical coding, billing, payment posting, denial management, and AR follow-up.",
  },
  {
    question: "Who do you work with?",
    answer:
      "Independent and group medical practices, specialty clinics, outpatient facilities, and organizations seeking RCM support.",
  },
  {
    question: "Which medical specialties do you support?",
    answer:
      "Primary care, internal medicine, mental health, cardiology, orthopedics, pain management, and other outpatient specialties.",
  },
  {
    question: "Do you work with US providers only?",
    answer:
      "Yes. Services are aligned to US healthcare providers, payers, and reimbursement systems.",
  },
  {
    question: "How do you ensure data security and compliance?",
    answer:
      "Workflows use secure systems, controlled access, encrypted communication, and HIPAA-aligned practices.",
  },
  {
    question: "Do you sign Business Associate Agreements (BAA)?",
    answer:
      "Yes. BAAs are executed where required for access to protected health information.",
  },
  {
    question: "How does the onboarding process work?",
    answer:
      "Initial discovery, secure access setup, process alignment, and a structured transition with regular updates.",
  },
  {
    question: "Will you use our billing software or yours?",
    answer: "We work within the client's existing PM and EHR systems.",
  },
  {
    question: "How do you communicate with clients?",
    answer:
      "Secure email, scheduled coordination calls, and structured reporting for complete visibility.",
  },
  {
    question: "Are your services customizable?",
    answer:
      "Yes. Services can be engaged individually or as a complete RCM solution.",
  },
  {
    question: "How are services structured commercially?",
    answer:
      "Engagement models are based on scope, volume, and operational requirements.",
  },
  {
    question: "Do you follow CMS and payer guidelines?",
    answer:
      "Yes. Processes align with current payer policies and CMS guidance.",
  },
  {
    question: "How can we get started?",
    answer:
      "Reach out via the contact email to schedule an initial discussion and workflow review.",
  },
];

function News() {
  return (
    <section id="faq" className="news">
      <div className="container">
        <div className="section-header">
          <h2>FREQUENTLY ASKED QUESTIONS</h2>
          <div className="section-line">
            <span className="line"></span>
            <i className="fas fa-plus"></i>
            <span className="line"></span>
          </div>
          <p>Clear answers to common questions about our RCM services.</p>
        </div>
        <div className="news-grid">
          {faqItems.map((item) => (
            <div className="news-card" key={item.question}>
              <h3>{item.question}</h3>
              <p className="news-excerpt">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default News;
