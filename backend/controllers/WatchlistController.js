const { getWatchList } = require("../services/watchlistService");

module.exports.index = async (req, res) => {
    const stocksInfo = await getWatchList();
    res.status(200).json(stocksInfo);
};
