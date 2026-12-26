import client from "./client";
import { toast } from "sonner";

export const fetchHoldings = () => {
  return client
    .get("/api/holdings")
    .then((res) => res.data ?? [])
    .catch((err) => {
      const msg = err.response?.data?.customMsg || "Something went wrong!";
      toast.error(msg);
      return [];
    });
};
