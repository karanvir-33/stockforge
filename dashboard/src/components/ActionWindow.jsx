import { useContext, useEffect, useState } from "react";
import { fetchFunds } from "../api/fundsApi";
import { createOrder } from "../api/ordersApi";
import { formatAmount } from "../utils/formatters";
import { MyContext } from "../MyContext";

const ActionWindow = () => {
  const { selectedStock, setSelectedStock } = useContext(MyContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [fundsData, setFundsData] = useState(0);

  useEffect(() => {
    fetchFunds().then((data) => {
      if (!data) {
        return;
      }

      setFundsData(data?.availableCash ?? 0);
    });
  }, []);

  const price = Number(selectedStock?.stockPrice ?? 0);
  const totalPrice = Number(stockQuantity ?? 0) * price;

  const handleQtyChange = (e) => {
    const val = Number(e.target.value ?? 0);
    setStockQuantity(val);
  };

  const handleOrder = (e) => {
    e.preventDefault();

    createOrder({
      name: selectedStock?.stockName ?? "",
      qty: stockQuantity ?? 0,
      price,
      mode: selectedStock?.mode ?? "",
    }).then((ok) => {
      if (ok) {
        handleCancelClick();
      }
    });
  };

  const handleCancelClick = () => {
    setSelectedStock((prev) => {
      return {
        ...prev,
        isSelected: false,
      };
    });
  };

  return (
    <div className="d-flex flex-column m-auto align-items-center gap-4 bg-secondary w-50 h-75  justify-content-center">
      <h3>{selectedStock?.stockName ?? ""}</h3>
      <div className="d-flex align-items-center justify-content-between my-5">
        <label htmlFor="availableFunds" className="form-label mb-0 fw-semibold">
          Total Funds Available:
        </label>
        <input
          type="text"
          id="availableFunds"
          readOnly
          value={formatAmount(fundsData)}
          className="form-control w-50 bg-light text-dark fw-semibold"
        />
      </div>

      <div className="d-flex align-items-center gap-5 mt-9">
        <label htmlFor="qty">Qty :</label>
        <input
          type="number"
          id="qty"
          min="1"
          onChange={(e) => handleQtyChange(e)}
          value={stockQuantity}
          className="form-control w-auto"
        />

        <label htmlFor="price">Estimated Cost :</label>
        <input
          type="text"
          id="price"
          value={formatAmount(totalPrice)}
          readOnly
          className="form-control w-auto"
        />
      </div>

      <div className="d-flex gap-2 w-100 justify-content-center mt-5">
        <button
          type="button"
          className="btn btn-primary"
          onClick={(e) => handleOrder(e)}
        >
          {selectedStock?.mode ?? ""}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleCancelClick}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ActionWindow;