import docOne from "../assets/doc-1.png";
import docTwo from "../assets/doc-2.png";
import docThree from "../assets/doc-3.png";
import docFour from "../assets/doc-4.png";
import patientOne from "../assets/patient-1.jpg";
import patientTwo from "../assets/patient-2.jpg";
import serviceBg from "../assets/service-bg.jpg";
import tabOne from "../assets/tab-1.jpg";

const whoWeServeItems = [
  {
    id: 1,
    title: "Hospitals & Health Systems",
    text: "Scalable revenue cycle solutions for complex, multi-facility environments.",
    image: serviceBg,
  },
  {
    id: 2,
    title: "Physician Groups & Specialty Practices",
    text: "Specialty-specific workflows for accurate coding and clean claims.",
    image: docOne,
  },
  {
    id: 3,
    title: "Oncology Practices & Cancer Centers",
    text: "Precision billing for complex treatments and high-cost therapies.",
    image: docTwo,
  },
  {
    id: 4,
    title: "Primary Care & Internal Medicine",
    text: "High-volume eligibility, referrals, and clean claims support.",
    image: patientOne,
  },
  {
    id: 5,
    title: "Ambulatory & Outpatient Centers",
    text: "Efficient workflows for same-day and high-volume services.",
    image: tabOne,
  },
  {
    id: 6,
    title: "Behavioral & Mental Health Providers",
    text: "Authorization oversight and billing accuracy for behavioral health.",
    image: docThree,
  },
  {
    id: 7,
    title: "Diagnostics, Imaging & Labs",
    text: "Coding, referrals, and claim accuracy for imaging and lab services.",
    image: docFour,
  },
  {
    id: 8,
    title: "Therapy & Rehabilitation Centers",
    text: "Documentation review and proactive AR follow-up.",
    image: patientTwo,
  },
  {
    id: 9,
    title: "Home Health Agencies & SNFs",
    text: "Compliance-focused billing and revenue recovery support.",
    image: serviceBg,
  },
];

function Gallery() {
  return (
    <section id="who-we-serve" className="gallery">
      <div className="container">
        <div className="section-header">
          <h2>WHO WE SERVE</h2>
          <div className="section-line">
            <span className="line"></span>
            <i className="fas fa-plus"></i>
            <span className="line"></span>
          </div>
          <p>
            From provider onboarding to payment posting, Codeplus RCM delivers
            end-to-end revenue cycle management for healthcare organizations of
            every size.
          </p>
        </div>
        <div className="gallery-grid">
          {whoWeServeItems.map((item) => (
            <div key={item.id} className="gallery-item">
              <img
                className="gallery-img-placeholder"
                src={item.image}
                alt={item.title}
                style={{"height" : "250px", "width" : "100%"}}
                
              />
              <div className="gallery-overlay">
                <div className="gallery-overlay-content">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
