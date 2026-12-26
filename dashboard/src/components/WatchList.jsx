import { Tooltip, Grow } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { DoughnutChart } from "./DoughnutChart";
import {
  KeyboardArrowUp,
  KeyboardArrowDown,
  BarChartOutlined,
  MoreHoriz,
} from "@mui/icons-material";
import { fetchWatchlist } from "../api/watchlistApi";
import { formatAmount } from "../utils/formatters";
import { MyContext } from "../MyContext";

function WatchList() {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    fetchWatchlist()
      .then((quotes) => {
        setWatchlist(quotes ?? []);
      })
      .catch(() => {
        console.log("Unable to fetch watchlist");
      });
  }, []);

  const enrichedWatchlist = (watchlist ?? []).map((stock) => {
    const name = stock?.name ?? "";
    const price = Number(stock?.price ?? 0);
    const percent = Number(stock?.percent ?? 0);
    const isDown = Boolean(stock?.isDown);

    return {
      name,
      price,
      percent,
      isDown,
      directionClass: isDown ? "down" : "up",
      formattedPrice: formatAmount(price),
    };
  });

  const labels = enrichedWatchlist.map((stock) => stock.name);
  const prices = enrichedWatchlist.map((stock) => stock.price);

  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: prices,
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg: S&P 500, AMZN, NVDA etc."
          className="search"
        />
      </div>

      <ul className="list">
        {enrichedWatchlist.map((stock, idx) => {
          return (
            <WatchListItem
              stock={stock}
              key={idx}
            />
          );
        })}
      </ul>
      <DoughnutChart data={data} />
    </div>
  );
}

function WatchListItem({ stock }) {
  const [showWatchListActions, setShowWatchListActions] = useState(false);

  const handleMouseEnter = () => setShowWatchListActions(() => true);
  const handleMouseLeave = () => setShowWatchListActions(() => false);

  const name = stock?.name ?? "";
  const price = Number(stock?.price ?? 0);
  const percent = Number(stock?.percent ?? 0);
  const isDown = Boolean(stock?.isDown);
  const directionClass = stock?.directionClass ?? (isDown ? "down" : "up");
  const formattedPrice = stock?.formattedPrice ?? formatAmount(price);

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <p className={directionClass}>{name}</p>
        <div className="itemInfo">
          <span className="percent">{percent} %</span>
          {isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}

          <span className="price">${formattedPrice}</span>
        </div>
      </div>
      {showWatchListActions && (
        <WatchListActions
          uid={name}
          stockPrice={price}
        />
      )}
    </li>
  );
}

function WatchListActions({ uid, stockPrice }) {
  const { setSelectedStock } = useContext(MyContext);

  const handleClick = (mode) => {
    setSelectedStock((prev) => {
      return {
        ...prev,
        isSelected: true,
        stockName: uid,
        stockPrice: Number(stockPrice ?? 0),
        mode: mode,
      };
    });
  };

  return (
    <span className="actions">
      <span>
        <Tooltip
          title="Buy (B)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="buy" onClick={() => handleClick("Buy")}>
            Buy
          </button>
        </Tooltip>
        <Tooltip
          title="Sell (S)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="sell" onClick={() => handleClick("Sell")}>
            Sell
          </button>
        </Tooltip>
        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
}

export default WatchList;