import { Link } from "react-router-dom";

function Footer() {
  const socialIcons = [
    "twitter",
    "facebook",
    "instagram",
    "linkedin",
    "telegram",
  ];

  const footerColumns = [
    {
      heading: "Company",
      links: [
        { label: "About", to: "/about" },
        { label: "Products", to: "/product" },
        { label: "Pricing", to: "/pricing" },
        { label: "Referral programme", to: "#" },
        { label: "Careers", to: "#" },
        { label: "StockForge.tech", to: "#" },
        { label: "Press & media", to: "#" },
      ],
    },
    {
      heading: "Support",
      links: [
        { label: "Contact", to: "/support" },
        { label: "Support Portal", to: "/support" },
        { label: "Market Insights", to: "#" },
        { label: "Fee schedule ($ CAD)", to: "#" },
        { label: "API & resources", to: "#" },
      ],
    },
    {
      heading: "Account",
      links: [
        { label: "Open an account", to: "/signup" },
        { label: "Fund transfer", to: "#" },
        { label: "Margin & accounts", to: "/pricing" },
      ],
    },
  ];

  const legalLinks = [
    "TSX",
    "TSXV",
    "NASDAQ",
    "NYSE",
    "Terms & conditions",
    "Policies & procedures",
    "Privacy policy",
    "Disclosure",
  ];

  return (
    <footer className="border-top mt-12 bg-secondary">
      <div className="container mt-4 md:mt-5 px-3 py-4 md:p-5">
        <div className="row">
          <div className="col-12 lg:col-4 mb-5 lg:mb-0">
            <img
              src="media/images/logo.svg"
              alt="StockForge"
              className="img-fluid w-50"
            />
            <p className="mt-3 md:mt-4">
              &copy; 2026 StockForge Inc. All rights reserved.
            </p>
            <div>
              {socialIcons.map((icon) => (
                <i key={icon} className={`fa-brands fa-${icon} me-3`}></i>
              ))}
            </div>
          </div>

          <div className="col-12 lg:col-8">
            <div className="row">
              {footerColumns.map((col) => (
                <div className="col-12 sm:col-4 mb-4 sm:mb-0" key={col.heading}>
                  <p className="fw-semibold">{col.heading}</p>
                  {col.links.map((link) => (
                    <Link
                      key={link.label}
                      to={link.to}
                      className="text-decoration-none fg-secondary d-block mb-2 md:mb-3"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 fs-sm fg-secondary">
          <p>
            <b>Disclaimer:</b> StockForge is a personal educational and
            portfolio project and is not a registered broker-dealer or
            affiliated with any stock brokerage. All market data, accounts, and
            trades are simulated for demonstration purposes only.
          </p>
          <p>
            Investing in equities, ETFs, and derivatives involves risk,
            including possible loss of principal. Market data is provided for
            informational purposes only and does not constitute financial or
            investment advice.
          </p>

          <p>Past performance is not indicative of future results.</p>
        </div>

        <div className="d-flex justify-content-center flex-wrap gap-3 md:gap-4 mt-4">
          {legalLinks.map((item) => (
            <Link
              key={item}
              to="#"
              className="text-decoration-none fg-secondary"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
