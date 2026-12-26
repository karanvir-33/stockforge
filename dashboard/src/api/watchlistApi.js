import client from "./client";

export const fetchWatchlist = () => {
  return client
    .get("/api/watchlist")
    .then((res) => res.data ?? [])
    .catch((err) => {
      const msg = err.response?.data?.customMsg || "Something went wrong!";
      toast.error(msg);
      return [];
    });
};
