import { Fragment } from "react";
import { Link } from "react-router-dom";

function Team() {
  const paragraphs = [
    "StockForge was created as a hands-on project to explore how commission-free trading apps structure watchlists, order tickets, pricing views, and account workflows.",
    "Built with a focus on clear layouts, predictable state flow, and responsive interfaces tailored for simulated Canadian market scenarios.",
    "Building clean, fast software is the craft behind this project.",
  ];

  const socialLinks = [
    { label: "Linkedin", to: "#" },
    { label: "Instagram", to: "#" },
    { label: "X", to: "#" },
  ];

  return (
    <div className="container mt-12 px-3 py-4 md:p-5 border-top">
      <div className="row">
        <div className="col-12">
          <h1 className="fs-3xl text-center fw-semibold">People</h1>
        </div>
      </div>

      <div
        className="row mt-4 md:mt-5 fg-secondary"
        style={{ lineHeight: "1.8" }}
      >
        <div className="d-none lg:block lg:col-1 xl:col-2"></div>
        <div className="col-12 md:col-5 lg:col-4 p-3 md:p-4 lg:p-5 mb-4 md:mb-0 text-center">
          <img
            src="media/images/team.png"
            alt="StockForge Creator"
            className="img-fluid rounded-circle w-75 sm:w-50 md:w-75"
          />
          <h4 className="mt-5">Team</h4>
          <h6>Leadership & Engineering</h6>
        </div>
        <div className="col-12 md:col-7 lg:col-6 p-3 md:p-4 lg:p-5">
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}

          <p>
            Connect on{" "}
            {socialLinks.map((link, index) => (
              <Fragment key={link.label}>
                <Link to={link.to} className="text-decoration-none">
                  {link.label}
                </Link>
                {index < socialLinks.length - 1 && " / "}
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
