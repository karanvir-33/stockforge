import { Link } from "react-router-dom";

function Education() {
  const educationItems = [
    {
      description:
        "ForgeAcademy, our comprehensive online stock market education library covering everything from the basics to advanced trading.",
      linkLabel: "ForgeAcademy",
      to: "/support",
    },
    {
      description:
        "StockForge Q&A, a simulated community and Q&A concept showcasing how traders explore market topics and questions.",
      linkLabel: "StockForge Q&A",
      to: "/support",
    },
  ];

  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row">
        <div className="col-12 lg:col-6 mb-4 lg:mb-0 text-center">
          <img
            src="media/images/education.svg"
            alt="ForgeAcademy Market Education"
            className="img-fluid"
          />
        </div>

        <div className="col-12 lg:col-6 p-3 md:p-4 lg:p-5">
          <h1 className="fs-2 md:fs-1">Free and open market education</h1>
          {educationItems.map((item) => (
            <div key={item.linkLabel}>
              <p className="mt-10">{item.description}</p>
              <Link to={item.to} className="text-decoration-none">
                {item.linkLabel}{" "}
                <i className="fa-solid fa-arrow-right-long"></i>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Education;
