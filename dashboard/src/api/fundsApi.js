import client from "./client";
import { toast } from "sonner";

export const fetchFunds = () => {
  return client
    .get("/api/funds")
    .then((res) => ({
      availableCash: res.data?.availableCash ?? 0,
      totalDeposits: res.data?.totalDeposits ?? 0,
      totalWithdrawn: res.data?.totalWithdrawn ?? 0,
    }))
    .catch((err) => {
      toast.error(err.response?.data?.customMsg || "Could not load funds.");
      return null;
    });
};

export const submitFundTransaction = ({ action, amount, method }) => {
  const isAdd = action === "add";
  const endpoint = isAdd ? "/api/funds/add" : "/api/funds/withdraw";
  const type = isAdd ? "deposit" : "withdrawal";

  return client
    .post(endpoint, {
      amount: Number(amount ?? 0),
      idempotencyKey: crypto.randomUUID(),
      type,
      method,
    })
    .then((res) => {
      const successMsg = res.data?.message || (isAdd ? "Funds added successfully!" : "Withdrawal submitted successfully!");
      toast.success(successMsg);
      return true;
    })
    .catch((err) => {
      const msg = err.response?.data?.customMsg || "Something went wrong!";
      toast.error(msg);
      return false;
    });
};