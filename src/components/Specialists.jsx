import docOne from "../assets/doc-1.png";
import docTwo from "../assets/doc-2.png";
import docThree from "../assets/doc-3.png";
import docFour from "../assets/doc-4.png";

const platforms = [
  { name: "AdvancedMD", type: "Billing Platform", image: docOne },
  { name: "Athenahealth", type: "EHR Platform", image: docTwo },
  { name: "CureMD", type: "EHR Platform", image: docThree },
  { name: "DrChrono", type: "EHR Platform", image: docFour },
  { name: "Kareo", type: "Billing Platform", image: docOne },
  { name: "Raintree", type: "EHR Platform", image: docTwo },
  { name: "eClinicalWorks", type: "EHR Platform", image: docThree },
  { name: "PracticeSuite", type: "Practice Management", image: docFour },
  { name: "Experity", type: "Urgent Care Platform", image: docOne },
  { name: "Availity", type: "Clearinghouse", image: docTwo },
  { name: "Change Healthcare", type: "Clearinghouse", image: docThree },
  { name: "Waystar", type: "Clearinghouse", image: docFour },
  { name: "Optum", type: "Clearinghouse", image: docOne },
  { name: "TriZetto", type: "Clearinghouse", image: docTwo },
];

function Specialists() {
  return (
    <section id="technology" className="specialists">
      <div className="container">
        <div className="section-header">
          <h2>TECHNOLOGY & PLATFORMS</h2>
          <div className="section-line">
            <span className="line"></span>
            <i className="fas fa-plus"></i>
            <span className="line"></span>
          </div>
          <p>
            Our specialists work across leading US medical billing and EHR
            platforms, adapting to your existing systems for seamless
            integration and workflow continuity.
          </p>
        </div>
        <div className="specialists-grid">
          {platforms.map((platform, index) => (
            <div className="specialist-card" key={`${platform.name}-${index}`}>
              <div className="specialist-image">
                <img src={platform.image} alt={platform.name}  />
              </div>

              <div className="specialist-overlay">
                <h3>{platform.name}</h3>
                <p>{platform.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specialists;
