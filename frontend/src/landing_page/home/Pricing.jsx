import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row">
        <div className="col-12 lg:col-4 mb-4 lg:mb-0">
          <h1 className="fs-2 md:fs-1">Unbeatable pricing</h1>
          <p className="mt-3">
            We pioneered commission-free investing and price transparency in
            Canada. Flat fees and no hidden charges.
          </p>
          <Link to="#" className="text-decoration-none">
            See pricing <i className="fa-solid fa-arrow-right-long"></i>
          </Link>
        </div>

        <div className="d-none lg:block lg:col-2"></div>

        <div className="col-12 lg:col-6">
          <div className="row">
            <div className="col-12 sm:col-6 border text-center p-4 md:p-5">
              <h1>$0</h1>
              <p className="mt-3">
                Free equity, ETF, and <br />
                mutual fund trades
              </p>
            </div>

            <div className="col-12 sm:col-6 border text-center p-4 md:p-5">
              <h1>$4.95</h1>
              <p className="mt-3">Options and active trades</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
