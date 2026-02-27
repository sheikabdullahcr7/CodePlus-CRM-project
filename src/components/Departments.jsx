import { useState } from "react";
import departmentImage from "../assets/tab-1.jpg";

const departmentIcons = [
  { id: "anesthesiology", label: "ANESTHESIOLOGY", icon: "fa-lungs" },
  { id: "cardiology", label: "CARDIOLOGY", icon: "fa-heart" },
  { id: "orthopedics", label: "ORTHOPEDICS", icon: "fa-bone" },
  { id: "radiology", label: "RADIOLOGY", icon: "fa-radiation" },
  { id: "oncology", label: "ONCOLOGY", icon: "fa-dna" },
  { id: "emergency", label: "EMERGENCY MEDICINE", icon: "fa-ambulance" },
  { id: "urgent-care", label: "URGENT CARE", icon: "fa-notes-medical" },
  { id: "primary-care", label: "PRIMARY CARE", icon: "fa-stethoscope" },
  { id: "snf", label: "SNF SUPPORT", icon: "fa-hospital" },
  { id: "multispecialty", label: "MULTI-SPECIALTY", icon: "fa-user-md" },
];

const departmentDetails = [
  {
    id: "anesthesiology",
    title: "Anesthesiology",
    paragraphs: [
      "Our experience spans a wide range of specialties across hospitals, physician groups, and multi-specialty practices.",
      "Workflows adapt to specialty-specific coding, authorization, and payer requirements to support clean claims and predictable reimbursement.",
    ],
    features: [
      "Specialty-aware workflows",
      "Payer-specific compliance",
      "Scalable revenue cycle support",
    ],
    image: departmentImage,
  },
  {
    id: "cardiology",
    title: "Cardiology",
    paragraphs: [
      "We support cardiology practices with structured coding, authorization, and claims workflows aligned to payer expectations.",
    ],
    features: [
      "Claims accuracy and compliance",
      "Authorization tracking",
      "Revenue integrity focus",
    ],
    image: departmentImage,
  },
  {
    id: "orthopedics",
    title: "Orthopedics",
    paragraphs: [
      "Orthopedics workflows are supported by specialty-aware coding and structured denial prevention to protect reimbursement.",
    ],
    features: [
      "Specialty documentation alignment",
      "Payer rule adherence",
      "Structured AR follow-up",
    ],
    image: departmentImage,
  },
  {
    id: "radiology",
    title: "Radiology",
    paragraphs: [
      "Radiology billing support includes coding accuracy, authorization checks, and clean claim submission.",
    ],
    features: [
      "Clear authorization tracking",
      "Clean claims focus",
      "Consistent payer follow-up",
    ],
    image: departmentImage,
  },
  {
    id: "oncology",
    title: "Oncology",
    paragraphs: [
      "Oncology workflows require precision coding, authorization oversight, and disciplined denial recovery.",
    ],
    features: [
      "High-value claim support",
      "Documentation-aligned coding",
      "AR recovery focus",
    ],
    image: departmentImage,
  },
  {
    id: "emergency",
    title: "Emergency Medicine",
    paragraphs: [
      "Emergency medicine billing requires timely submission and accurate documentation alignment to reduce denials.",
    ],
    features: [
      "Fast, clean claim cycles",
      "Denial prevention",
      "Reliable reimbursement",
    ],
    image: departmentImage,
  },
  {
    id: "urgent-care",
    title: "Urgent Care",
    paragraphs: [
      "Urgent care support focuses on high-volume eligibility checks, billing accuracy, and fast reimbursement.",
    ],
    features: [
      "Eligibility and benefits focus",
      "Clean claim submission",
      "Consistent AR follow-up",
    ],
    image: departmentImage,
  },
  {
    id: "primary-care",
    title: "Primary Care",
    paragraphs: [
      "Primary care practices benefit from structured eligibility, authorization, and billing workflows.",
    ],
    features: [
      "Accurate patient access",
      "Coding consistency",
      "Stable reimbursement",
    ],
    image: departmentImage,
  },
  {
    id: "snf",
    title: "SNF Facility Support",
    paragraphs: [
      "Facility-based support emphasizes documentation accuracy, compliance, and disciplined payment posting.",
    ],
    features: [
      "Compliance-focused workflows",
      "Structured denial management",
      "Reliable reporting",
    ],
    image: departmentImage,
  },
  {
    id: "multispecialty",
    title: "Multi-Specialty Practices",
    paragraphs: [
      "We coordinate multi-specialty revenue cycle workflows with clear accountability and consistent financial visibility.",
    ],
    features: [
      "Cross-specialty coordination",
      "Scalable operations",
      "Predictable cash flow",
    ],
    image: departmentImage,
  },
];

function Departments() {
  const [activeDepartment, setActiveDepartment] = useState("anesthesiology");

  return (
    <section className="departments" id="specialties">
      <div className="container">
        <div className="section-header">
          <h2>SPECIALTIES WE SUPPORT</h2>
          <div className="section-line">
            <span className="line"></span>
            <i className="fas fa-plus"></i>
            <span className="line"></span>
          </div>
          <p>
            Our experience spans a wide range of specialties across hospitals,
            physician groups, and multi-specialty practices.
          </p>
        </div>
        <div className="departments-content">
          <div className="departments-icons">
            {departmentIcons.map((dept) => (
              <div
                key={dept.id}
                className={`dept-icon ${
                  activeDepartment === dept.id ? "active" : ""
                }`.trim()}
                data-dept={dept.id}
                onClick={() => setActiveDepartment(dept.id)}
              >
                <i className={`fas ${dept.icon}`}></i>
                <span>{dept.label}</span>
              </div>
            ))}
          </div>
          <div className="departments-details">
            {departmentDetails.map((dept) => (
              <div
                key={dept.id}
                className={`dept-detail ${
                  activeDepartment === dept.id ? "active" : ""
                }`.trim()}
                id={dept.id}
              >
                <div className="dept-detail-content">
                  <div className="dept-text">
                    <h3>{dept.title}</h3>
                    {dept.paragraphs.map((paragraph, index) => (
                      <p key={`${dept.id}-p-${index}`}>{paragraph}</p>
                    ))}
                    <ul className="dept-features">
                      {dept.features.map((feature) => (
                        <li key={`${dept.id}-${feature}`}>
                          <i className="fas fa-check"></i> {feature}
                        </li>
                      ))}
                    </ul>
                    <button className="btn-read-more">Read More</button>
                  </div>
                  <div className="dept-image">
                    <img
                      className="dept-img-placeholder"
                      src={dept.image}
                      alt={dept.title}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Departments;
