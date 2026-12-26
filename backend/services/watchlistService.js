const axios = require("axios");
const { ExpressError } = require("../utils/ExpressError");

let cachedWatchList = null;
let cachedAt = 0;

const getWatchList = () => {
    if (cachedWatchList && (Date.now() - cachedAt < 10 * 60 * 1000)) {
        return Promise.resolve(cachedWatchList);
    }

    if (!process.env.FINNHUB_API_KEY) {
        return Promise.reject(new ExpressError(500, "Internal Server Error."));
    }

    const stockTickers = [
        "AAPL", "MSFT", "NVDA", "GOOGL", "AMZN",
        "META", "TSLA", "NFLX", "SHOP", "RY",
        "TD", "AMD", "JPM", "VOO", "COST"
    ];

    const promises = stockTickers.map((stock) => {
        return axios
            .get("https://finnhub.io/api/v1/quote", {
                params: {
                    symbol: stock,
                    token: process.env.FINNHUB_API_KEY,
                },
            })
            .then((stockData) => ({
                name: stock,
                price: stockData.data.c,
                percent: stockData.data.dp,
                isDown: stockData.data.dp < 0,
            }));
    });

    return Promise.all(promises)
        .then((stocksInfo) => {
            cachedWatchList = stocksInfo;
            cachedAt = Date.now();
            return stocksInfo;
        })
        .catch((err) => {
            throw new ExpressError(err.response?.status || 502, "Failed to fetch watchlist.");
        });
};

module.exports = { getWatchList };
