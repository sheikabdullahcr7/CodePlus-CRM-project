import { useEffect, useRef, useState } from "react";
import logoImage from "../assets/logo.jpeg";

const navItems = [
//   {
//     id: "home",
//     label: "HOME",
//     href: "#home",
//   },
//   {
//     id: "about",
//     label: "ABOUT US",
//     href: "#about",
//   },
  {
    id: "services",
    label: "SERVICES",
    href: "#services",
    submenu: [
      {
        label: "Revenue Cycle Management (Overview)",
        href: "#services",
      },
      {
        label: "Provider Credentialing & Enrollment",
        href: "#credentialing",
      },
      {
        label: "Eligibility & Benefits Verification",
        href: "#eligibility",
      },
      {
        label: "Referral & Prior Authorization",
        href: "#authorization",
      },
      { label: "Medical Coding", href: "#coding" },
      { label: "Medical Billing", href: "#billing" },
      {
        label: "Payment Posting & Reconciliation",
        href: "#payment-posting",
      },
      { label: "Denial Management", href: "#denial-management" },
      { label: "AR Follow-Up & Recovery", href: "#ar-followup" },
    ],
  },
  {
    id: "who-we-serve",
    label: "WHO WE SERVE",
    href: "#who-we-serve",
  },
  {
    id: "core-strengths",
    label: "CORE STRENGTHS",
    href: "#core-strengths",
  },
  {
    id: "hipaa",
    label: "HIPAA & COMPLIANCE",
    href: "#hipaa",
  },
  {
    id: "faq",
    label: "FAQ",
    href: "#faq",
  },
  {
    id: "contact",
    label: "CONTACT US",
    href: "#contact",
  },
  {
    id: "legal",
    label: "LEGAL",
    href: "#legal",
    submenu: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms & Conditions", href: "#terms" },
      { label: "Sitemap", href: "#sitemap" },
    ],
  },
];

function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeMobileItem, setActiveMobileItem] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveMobileItem(null);
      }
    };

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavItemClick = (event, item) => {
    const hasMenu = Boolean(item.submenu || item.megaMenu);

    if (window.innerWidth <= 768 && hasMenu) {
      event.preventDefault();
      setActiveMobileItem((current) => (current === item.id ? null : item.id));
      return;
    }

    setIsNavOpen(false);
    setActiveMobileItem(null);
  };

  const handleSubmenuClick = () => {
    setIsNavOpen(false);
    setActiveMobileItem(null);
  };

  return (
    <header
      className="header"
      style={
        isScrolled ? { boxShadow: "0 2px 20px rgba(0,0,0,0.15)" } : undefined
      }
    >
      <div className="container">
        <div className="logo">
          <img src={logoImage} alt="CODEPLUS RCM Logo" className="logo-image" />
        </div>
        <nav className="nav" ref={navRef}>
          <ul className={`nav-list ${isNavOpen ? "active" : ""}`.trim()}>
            {navItems.map((item) => (
              <li
                key={item.id}
                className={`nav-item ${
                  activeMobileItem === item.id ? "active" : ""
                }`.trim()}
              >
                <a
                  href={item.href}
                  className="nav-link"
                  onClick={(event) => handleNavItemClick(event, item)}
                >
                  {item.label}
                  {item.submenu ? (
                    <i className="fas fa-chevron-down"></i>
                  ) : null}
                </a>
                {item.submenu && (
                  <ul className="dropdown-menu">
                    {item.submenu.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} onClick={handleSubmenuClick}>
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                {item.megaMenu && (
                  <div className="mega-menu">
                    {item.megaMenu.map((column) => (
                      <div className="mega-menu-column" key={column.title}>
                        <h4>{column.title}</h4>
                        <ul>
                          {column.links.map((link) => (
                            <li key={link.label}>
                              <a href={link.href} onClick={handleSubmenuClick}>
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="search-bar">
            <input type="text" placeholder="Search Here" />
            <button className="search-btn">
              <i className="fas fa-search"></i>
            </button>
          </div>
          <div
            className={`hamburger ${isNavOpen ? "active" : ""}`.trim()}
            onClick={() => setIsNavOpen((open) => !open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
