import { useContext, useEffect, useState } from "react";
import { fetchFunds } from "../api/fundsApi";
import { fetchHoldings } from "../api/holdingsApi";
import { fetchWatchlist } from "../api/watchlistApi";
import { formatAmount } from "../utils/formatters";
import { MyContext } from "../MyContext";

function Summary() {
  const { username } = useContext(MyContext);

  const [fundsData, setFundsData] = useState({
    availableCash: 0,
    totalWithdrawn: 0,
    totalDeposits: 0,
  });

  const [holdings, setHoldings] = useState([]);
  const [watchlistQuotes, setWatchlistQuotes] = useState([]);

  useEffect(() => {
    Promise.all([fetchFunds(), fetchHoldings(), fetchWatchlist()])
      .then(([fundsRes, holdingsRes, quotesRes]) => {
        setFundsData({
          availableCash: Number(fundsRes?.availableCash ?? 0),
          totalWithdrawn: Number(fundsRes?.totalWithdrawn ?? 0),
          totalDeposits: Number(fundsRes?.totalDeposits ?? 0),
        });
        setHoldings(holdingsRes ?? []);
        setWatchlistQuotes(quotesRes ?? []);
      })
      .catch(() => {
        console.log("Unable to load summary data");
      });
  }, []);

  const pricesMap = {};

  watchlistQuotes.forEach((stock) => {
    const name = stock?.name;
    if (name) {
      pricesMap[name] = Number(stock?.price ?? 0);
    }
  });

  const enrichedHoldings = holdings.map((item) => {
    const name = item?.name ?? "";
    const avg = Number(item?.avgPrice ?? 0);
    const qty = Number(item?.qty ?? 0);
    const ltp = Number(pricesMap?.[name] ?? avg);
    const investment = avg * qty;
    const currentValue = ltp * qty;

    return {
      name,
      avg,
      qty,
      ltp,
      investment,
      currentValue,
    };
  });

  let totalInvestment = 0;
  let currentValue = 0;

  enrichedHoldings.forEach((holding) => {
    totalInvestment += holding.investment;
    currentValue += holding.currentValue;
  });

  const pnl = currentValue - totalInvestment;
  const pnlPercent = totalInvestment > 0 ? (pnl / totalInvestment) * 100 : 0;

  const availableCash = Number(fundsData?.availableCash ?? 0);
  const totalWithdrawn = Number(fundsData?.totalWithdrawn ?? 0);
  const totalDeposits = Number(fundsData?.totalDeposits ?? 0);
  const pnlClass = pnl >= 0 ? "profit" : "loss";
  const formattedPnlPercent = formatAmount(Math.abs(pnlPercent));
  const displayName = username ? username.charAt(0).toUpperCase() + username.slice(1) : "there";

  return (
    <>
      <div className="username">
        <h6>Hi, {displayName}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{formatAmount(availableCash)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{formatAmount(totalWithdrawn)}</span>
            </p>
            <p>
              Opening balance <span>{formatAmount(totalDeposits)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({enrichedHoldings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={pnlClass}>
              {formatAmount(pnl)}{" "}
              <small>
                {pnl >= 0
                  ? `+${formattedPnlPercent}%`
                  : `-${formattedPnlPercent}%`}
              </small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{formatAmount(currentValue)}</span>{" "}
            </p>
            <p>
              Investment <span>{formatAmount(totalInvestment)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
}

export default Summary;