import client from "./client";
import { toast } from "sonner";

export const fetchOrders = () => {
  return client
    .get("/api/orders")
    .then((res) => res?.data ?? [])
    .catch((err) => {
      const msg = err.response?.data?.customMsg || "Something went wrong!";
      toast.error(msg);
      return [];
    });
};

export const createOrder = ({ name, qty, price, mode }) => {
  return client
    .post("/api/orders/neworder", {
      name: name ?? "",
      qty: Number(qty ?? 0),
      price: Number(price ?? 0),
      mode: mode ?? "",
      idempotencyKey: crypto.randomUUID(),
    })
    .then((res) => {
      toast.success(res.data?.message || "Order placed successfully!");
      return true;
    })
    .catch((err) => {
      const msg = err.response?.data?.customMsg || "Something went wrong!";
      toast.error(msg);
      return false;
    });
};
