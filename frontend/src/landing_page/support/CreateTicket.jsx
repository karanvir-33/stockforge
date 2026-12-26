import { Link } from "react-router-dom";

function CreateTicket() {
  const ticketCategories = [
    {
      icon: "fa-solid fa-circle-plus",
      title: "Account Opening",
      links: [
        "Online Account Opening",
        "TFSA, RRSP & FHSA Accounts",
        "Corporate and Partnership Account",
        "Non-Resident Account Opening",
        "Charges at StockForge",
        "Linked Bank Account Setup",
        "Getting Started",
      ],
    },
    {
      icon: "fa-solid fa-user",
      title: "Your StockForge Account",
      links: [
        "Login Credentials",
        "Account Modification and Segment Addition",
        "Account ID and bank details",
        "Your Profile",
        "Transfer and conversion of shares",
      ],
    },
    {
      icon: "fa-solid fa-chart-column",
      title: "Trading and Platforms",
      links: [
        "Margin/leverage, Product and Order types",
        "StockForge Web and Mobile",
        "Trading FAQs",
        "Corporate Actions",
        "Price Alerts",
        "StockForge API",
        "Desktop and other platforms",
        "Research & Analytics",
        "Automated Orders",
      ],
    },
    {
      icon: "fa-regular fa-credit-card",
      title: "Funds",
      links: [
        "Adding Funds",
        "Fund Withdrawal",
        "Pre-Authorized Debits",
        "Adding Bank Accounts",
      ],
    },
    {
      icon: "fa-regular fa-circle",
      title: "Portfolio & Reporting",
      links: [
        "Reports",
        "Ledger",
        "Portfolio",
        "Trading Challenges",
        "IPO",
        "Referral Program",
      ],
    },
    {
      icon: "fa-solid fa-coins",
      title: "Funds & ETFs",
      links: [
        "Understanding Mutual Funds",
        "About Funds",
        "Buying and Selling Funds",
        "Recurring Investments",
        "Managing your Portfolio",
        "Mobile Fund Access",
        "Transferring Funds",
        "Government Securities",
      ],
    },
  ];

  const rows = [];
  for (let i = 0; i < ticketCategories.length; i += 3) {
    rows.push(ticketCategories.slice(i, i + 3));
  }

  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row">
        <div className="col-12">
          <h1 className="fs-xl fw-semibold">
            To create a ticket, select a relevant topic
          </h1>
        </div>
      </div>

      {rows.map((rowCategories, rowIndex) => (
        <div className="row mt-4 md:mt-5" key={rowIndex}>
          {rowCategories.map((category) => (
            <div
              className="col-12 md:col-6 lg:col-4 mb-4 lg:mb-0"
              key={category.title}
            >
              <h4 className="fg-secondary">
                <i className={category.icon}></i> {category.title}
              </h4>

              <div className="d-flex flex-column gap-2 mt-3 md:mt-4 p-2 md:p-3">
                {category.links.map((label) => (
                  <Link key={label} to="#" className="text-decoration-none">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default CreateTicket;
