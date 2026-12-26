import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <div className="container mt-12 px-3 py-4 md:p-5">
      <div className="row">
        <div className="col-12 text-center px-2 py-4 md:p-5">
          <h1 className="my-3 md:my-5 fs-2 md:fs-1">
            Open a StockForge account
          </h1>
          <p>
            Modern web terminal, $0 commission equity trades, and real-time
            portfolio analytics.
          </p>
          <Link
            to="/signup"
            className="btn bg-primary rounded-pill px-4 py-3 md:p-4 w-75 sm:w-50 lg:w-25 fs-md"
            style={{ color: "white" }}
          >
            Signup Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OpenAccount;
