import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row">
        <div className="col-12 text-center p-3 md:p-4 lg:p-5">
          <img
            src="media/images/homeHero.png"
            alt="StockForge Trading Platform Overview"
            className="img-fluid mb-5"
          />
          <h1 className="mt-3 md:mt-5 fs-2 md:fs-1">Invest in everything</h1>
          <p>
            Online platform to invest in stocks, ETFs, derivatives, mutual
            funds, and more
          </p>
          <Link
            to="/signup"
            className="btn bg-primary rounded-pill px-4 py-3 w-75 sm:w-50 md:w-25 fs-md"
            style={{ color: "white" }}
          >
            Signup Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;
