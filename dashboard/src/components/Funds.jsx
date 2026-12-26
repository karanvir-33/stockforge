import { useEffect, useState } from "react";
import { fetchFunds, submitFundTransaction } from "../api/fundsApi";
import { formatAmount, formatCurrency } from "../utils/formatters";

function Funds() {
  const [btn, setBtn] = useState("");
  const [fundsData, setFundsData] = useState({
    availableCash: 0,
    totalDeposits: 0,
    totalWithdrawn: 0,
  });

  useEffect(() => {
    fetchFunds().then((data) => {
      if (!data) {
        return;
      }

      setFundsData((prev) => ({
        ...prev,
        availableCash: data?.availableCash ?? 0,
        totalDeposits: data?.totalDeposits ?? 0,
        totalWithdrawn: data?.totalWithdrawn ?? 0,
      }));
    });
  }, [btn]);

  const handleClick = (btn) => {
    setBtn(btn);
  };

  return btn ? (
    <TransactionsWindow btn={btn} setBtn={setBtn} fundsData={fundsData} />
  ) : (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers</p>
        <button className="btn btn-green" onClick={() => handleClick("add")}>
          Add funds
        </button>
        <button
          className="btn btn-blue"
          onClick={() => handleClick("withdraw")}
        >
          Withdraw
        </button>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">
                {formatAmount(fundsData?.availableCash)}
              </p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{formatAmount(fundsData?.totalWithdrawn)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{formatAmount(fundsData?.availableCash)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function TransactionsWindow({ btn, setBtn, fundsData }) {
  const [amount, setAmount] = useState(1);
  const [method, setMethod] = useState("Interac e-Transfer");

  const handleChange = (e) => {
    setAmount(e.target.value);
  };

  const handleBtn = (e, mode) => {
    e.preventDefault();

    if (mode !== "submit") {
      setBtn("");
      return;
    }

    submitFundTransaction({ action: btn, amount, method }).then((ok) => {
      if (ok) {
        setBtn("");
      }
    });
  };

  return (
    <div className="d-flex flex-column m-auto align-items-center justify-content-center gap-4 bg-secondary text-white rounded-3 p-4 w-75 h-100">
      <h3 className="mb-2">{btn === "add" ? "Add funds" : "Withdraw funds"}</h3>

      <div className="w-75 mt-10">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <label
            htmlFor="availableFunds"
            className="form-label mb-0 fw-semibold"
          >
            Total Funds Available:
          </label>
          <input
            type="text"
            id="availableFunds"
            readOnly
            value={formatCurrency(fundsData?.availableCash)}
            className="form-control w-50 bg-light text-dark fw-semibold"
          />
        </div>

        <div className="d-flex align-items-center justify-content-between mb-3">
          <label htmlFor="amount" className="form-label mb-0 fw-semibold">
            {btn === "add" ? "Add funds:" : "Withdraw funds:"}
          </label>
          <input
            type="number"
            id="amount"
            min={1}
            value={amount}
            onChange={(e) => handleChange(e)}
            className="form-control w-50"
          />
        </div>

        <div className="d-flex align-items-center justify-content-between mb-3">
          <label htmlFor="method" className="form-label mb-0 fw-semibold">
            Payment Method:
          </label>
          <select
            id="method"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="form-control w-50"
          >
            <option value="Interac e-Transfer">Interac e-Transfer</option>
            <option value="Linked Bank Account">Linked Bank Account</option>
          </select>
        </div>
      </div>

      <div className="d-flex gap-3 w-100 justify-content-center mt-5">
        <button
          type="button"
          className="btn btn-primary px-4"
          onClick={(e) => handleBtn(e, "submit")}
        >
          Submit
        </button>
        <button
          type="button"
          className="btn btn-outline-light px-4"
          onClick={(e) => handleBtn(e, "cancel")}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Funds;