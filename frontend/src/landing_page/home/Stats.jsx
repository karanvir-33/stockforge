import { Link } from "react-router-dom";

function Stats() {
  const pillars = [
    {
      heading: "Customer-first always",
      body: "That's why 2+ million Canadian investors trust StockForge with $60+ billion CAD worth of equity and ETF assets.",
    },
    {
      heading: "No spam or gimmicks",
      body: 'No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.',
    },
    {
      heading: "The StockForge ecosystem",
      body: "Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.",
    },
    {
      heading: "Do better with money",
      body: "With built-in risk guardrails and trade safeguards, we don't just facilitate transactions, but actively help you do better with your money.",
    },
  ];

  const actionLinks = [
    {
      label: "Explore our products",
      to: "/product",
      className: "mx-5 text-decoration-none",
    },
    {
      label: "Try StockForge Web Demo",
      to: "/signup",
      className: "text-decoration-none",
    },
  ];

  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row">
        <div className="col-12 lg:col-6 p-3 md:p-4 lg:p-5 mb-4 lg:mb-0">
          <h1 className="mb-4 md:mb-5 fs-3xl">Trust with confidence</h1>

          {pillars.map((pillar) => (
            <div key={pillar.heading}>
              <h2 className="fs-lg fw-semibold">{pillar.heading}</h2>
              <p className="fg-secondary">{pillar.body}</p>
            </div>
          ))}
        </div>
        <div className="col-12 lg:col-6 text-center p-3 md:p-4 lg:p-5">
          <img
            src="media/images/ecosystem.png"
            alt="StockForge Ecosystem"
            className="img-fluid w-100 sm:w-75"
          />
          <div className="text-center">
            {actionLinks.map((link) => (
              <Link key={link.label} to={link.to} className={link.className}>
                {link.label} <i className="fa-solid fa-arrow-right-long"></i>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
