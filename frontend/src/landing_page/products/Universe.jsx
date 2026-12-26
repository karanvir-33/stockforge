import { Link } from "react-router-dom";

function Universe() {
  const ecosystemItems = [
    {
      logo: "media/images/thematicBasketsLogo.svg",
      alt: "ThematicBaskets",
      description: "Thematic investment platform",
    },
    {
      logo: "media/images/stockforgeFunds.svg",
      alt: "StockForge Funds",
      description: "Asset management",
    },
    {
      logo: "media/images/algoBuilderLogo.svg",
      alt: "AlgoBuilder",
      description: "Algo & strategy platform",
    },
    {
      logo: "media/images/bondForgeLogo.svg",
      alt: "BondForge",
      description: "Bonds & fixed income platform",
    },
    {
      logo: "media/images/optionsForgeLogo.svg",
      alt: "OptionsForge",
      description: "Options trading platform",
    },
    {
      logo: "media/images/shieldInsuranceLogo.svg",
      alt: "ShieldInsurance",
      description: "Insurance",
    },
  ];

  const columns = [];
  for (let i = 0; i < ecosystemItems.length; i += 2) {
    columns.push(ecosystemItems.slice(i, i + 2));
  }

  return (
    <div className="container mt-5 border-top px-3 py-4 md:p-5">
      <div className="row mt-5 text-center">
        <div className="col-12">
          <h1>The StockForge Ecosystem</h1>
          <p className="mt-5">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>
      </div>

      <div className="row mt-5 text-center">
        {columns.map((group, colIndex) => (
          <div
            className="col-12 md:col-6 lg:col-4 p-3 md:p-4 lg:p-5 mb-4 lg:mb-0 d-flex flex-column gap-4 md:gap-5"
            key={colIndex}
          >
            {group.map((item) => (
              <div key={item.alt}>
                <img
                  src={item.logo}
                  alt={item.alt}
                  className="img-fluid h-auto w-50"
                />
                <p className="fg-secondary mt-5">{item.description}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="row mt-5">
        <Link
          to="/signup"
          className="btn bg-primary rounded-pill px-4 py-3 w-75 sm:w-50 md:w-25 fs-md mx-auto text-center"
          style={{ color: "white" }}
        >
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Universe;
