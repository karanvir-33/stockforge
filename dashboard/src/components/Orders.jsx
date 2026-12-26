import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchOrders } from "../api/ordersApi";
import { formatAmount } from "../utils/formatters";

function Orders() {
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    fetchOrders()
      .then((orders) => {
        setAllOrders(orders ?? []);
      });
  }, []);

  const enrichedOrders = (allOrders ?? []).map((order) => {
    const name = order?.name ?? "";
    const qty = Number(order?.qty ?? 0);
    const price = Number(order?.price ?? 0);
    const totalPrice = price * qty;
    const mode = order?.mode ?? "";
    const status = order?.status ?? "";
    const isBuy = mode === "Buy";
    const isPlaced = status === "Placed";
    const formattedDate = order?.createdAt
      ? new Date(order.createdAt).toLocaleString()
      : "—";

    return {
      name,
      qty,
      price,
      totalPrice,
      mode,
      status,
      isBuy,
      isPlaced,
      formattedDate,
    };
  });

  return (
    <>
      {enrichedOrders.length === 0 ? (
        <div className="orders">
          <div className="no-orders">
            <p>You haven't placed any orders yet</p>
            <Link to="/" className="btn">
              Get started
            </Link>
          </div>
        </div>
      ) : (
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Price per share</th>
                <th>Total Price</th>
                <th>Mode</th>
                <th>Order Status</th>
                <th>Date Order Placed</th>
              </tr>
            </thead>
            <tbody>
              {enrichedOrders.map((order, idx) => {
                return (
                  <tr key={idx}>
                    <td>{order.name}</td>
                    <td>{order.qty}</td>
                    <td>{formatAmount(order.price)}</td>
                    <td>{formatAmount(order.totalPrice)}</td>
                    <td style={{ color: order.isBuy ? "green" : "red" }}>
                      {order.mode}
                    </td>
                    <td style={{ color: order.isPlaced ? "green" : "red" }}>
                      {order.status}
                    </td>
                    <td>{order.formattedDate}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default Orders;