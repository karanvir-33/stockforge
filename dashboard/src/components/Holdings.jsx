import { useEffect, useState } from "react";
import { fetchHoldings } from "../api/holdingsApi";
import { fetchWatchlist } from "../api/watchlistApi";
import { VerticalGraph } from "./VerticalGraph";
import { formatAmount, formatPercent } from "../utils/formatters";

function Holdings() {
  const [allHoldings, setAllHoldings] = useState([]);
  const [prices, setPrices] = useState({});

  useEffect(() => {
    fetchHoldings().then((holdings) => {
      setAllHoldings(holdings ?? []);
    });

    fetchWatchlist().then((watchlist) => {
      const list = watchlist ?? [];
      const pricesMap = {};

      list.forEach((stock) => {
        const name = stock?.name;
        if (name) {
          pricesMap[name] = Number(stock?.price ?? 0);
        }
      });

      setPrices(pricesMap);
    });
  }, []);

  const enrichedHoldings = allHoldings.map((holding) => {
    const name = holding?.name ?? "";
    const qty = Number(holding?.qty ?? 0);
    const avg = Number(holding?.avgPrice ?? 0);
    const ltp = Number(prices?.[name] ?? avg);
    const investment = avg * qty;
    const currVal = ltp * qty;
    const pnl = currVal - investment;

    return {
      name,
      qty,
      avg,
      ltp,
      investment,
      currVal,
      pnl,
    };
  });

  const labels = enrichedHoldings.map((holding) => holding.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: enrichedHoldings.map((stock) => stock.ltp),
        backgroundColor: "rgba(53, 162, 235, 0.5)",
      },
    ],
  };

  let totalInvestment = 0;
  let totalCurrentValue = 0;

  enrichedHoldings.forEach((holding) => {
    totalInvestment += holding.investment;
    totalCurrentValue += holding.currVal;
  });

  const totalPnl = totalCurrentValue - totalInvestment;
  const pnlPercent =
    totalInvestment > 0 ? (totalPnl / totalInvestment) * 100 : 0;

  return (
    <>
      <h3 className="title">Holdings ({enrichedHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
            </tr>
          </thead>
          <tbody>
            {enrichedHoldings.map((stock, idx) => {
              const profClass = stock.pnl >= 0 ? "profit" : "loss";

              return (
                <tr key={idx}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{formatAmount(stock.avg)}</td>
                  <td>{formatAmount(stock.ltp)}</td>
                  <td>{formatAmount(stock.currVal)}</td>
                  <td className={profClass}>{formatAmount(stock.pnl)}</td>
                  <td>—</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{formatAmount(totalInvestment)}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>{formatAmount(totalCurrentValue)}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={totalPnl >= 0 ? "profit" : "loss"}>
            {formatAmount(totalPnl)} ({formatPercent(pnlPercent)})
          </h5>
          <p>P&L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
}

export default Holdings;