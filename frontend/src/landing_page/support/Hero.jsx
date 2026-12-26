import { Link } from "react-router-dom";

function Hero() {
  const quickLinks = [
    "Track account opening",
    "Track account approval",
    "Intraday margins",
    "StockForge user manual",
  ];

  const featuredItems = [
    "Current Corporate Actions and Delistings - December 2026",
    "Latest Intraday Margin & Leverage Rates",
  ];

  const linkClass = "fg-white fs-lg";

  return (
    <div className="container-fluid mt-12 px-3 py-4 md:p-5 bg-primary">
      <div className="row fg-white text-center mt-3 md:mt-4 align-items-center">
        <div className="col-12 sm:col-6 mb-2 sm:mb-0">
          <h3>Support Portal</h3>
        </div>
        <div className="col-12 sm:col-6 mb-2 sm:mb-0">
          <Link className={linkClass} to="">
            Track Tickets
          </Link>
        </div>
      </div>

      <div className="row mt-4 md:mt-5 fg-white text-start mb-4 md:mb-5">
        <div className="col-12 lg:col-6 mb-4 lg:mb-0">
          <h4 style={{ lineHeight: "1.7" }}>
            Search for an answer or browse help topics <br />
            to create a ticket
          </h4>
          <input
            type="text"
            placeholder="Eg: how do i enable options trading, why is my order rejected .."
            className="w-100 md:w-75 p-3 md:p-4 mt-3"
          />
          <div className="mt-4 d-flex flex-wrap gap-2 md:gap-3">
            {quickLinks.map((label) => (
              <Link key={label} className={linkClass} to="">
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="col-12 lg:col-6">
          <h4>Featured</h4>
          <ol>
            {featuredItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default Hero;
