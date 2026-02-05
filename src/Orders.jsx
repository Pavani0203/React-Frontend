import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "./store";

// ICONS
import { BsReceipt, BsCalendarDate, BsCurrencyRupee } from "react-icons/bs";
import { RiShoppingBag2Fill, RiMoneyRupeeCircleFill } from "react-icons/ri";

function Orders() {

  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((state) => state.allOrders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const styles = {
    row: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "10px",
      fontSize: "15px",
      color: "#555",
      alignItems: "center"
    },
    label: {
      display: "flex",
      alignItems: "center",
      gap: "8px"
    }
  };

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", color: "#666", marginTop: "50px" }}>
        Loading Orders...
      </h2>
    );
  }

  if (error) {
    return (
      <h2 style={{ textAlign: "center", color: "red", marginTop: "50px" }}>
        Please login to fetch your orders...
      </h2>
    );
  }

  return (
    <div style={{ padding: "25px", maxWidth: "850px", margin: "auto" }}>

      <h1 style={{
        textAlign: "center",
        marginBottom: "30px",
        color: "#222",
        fontWeight: "600",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px"
      }}>
        <BsReceipt size={26} color="#ff6600" /> Order History
      </h1>

      {orders.length === 0 && (
        <p style={{
          textAlign: "center",
          color: "#777",
          fontSize: "18px"
        }}>
          No orders found.
        </p>
      )}

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            background: "#fff",
            borderRadius: "14px",
            padding: "20px",
            marginBottom: "30px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
            border: "1px solid #f1f1f1"
          }}
        >

          {/* ===== HEADER ===== */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            borderBottom: "1px solid #eee",
            paddingBottom: "12px",
            marginBottom: "18px"
          }}>

            <h2 style={{ fontSize: "18px", color: "#444", display: "flex", alignItems: "center", gap: "8px" }}>
              <RiShoppingBag2Fill color="#ff6600" /> Order: {order._id}
            </h2>

            <span style={{
              color: "#ff6600",
              fontSize: "14px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}>
              <BsCalendarDate /> {new Date(order.OrderDate).toLocaleString()}
            </span>

          </div>

          {/* ============ ITEMS LIST ============ */}
          <h3 style={{ marginBottom: "10px", color: "#444", fontWeight: "600" }}>
            Items
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>

            {order.items.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  gap: "12px",
                  padding: "12px",
                  borderRadius: "10px",
                  border: "1px solid #eee",
                  background: "#fafafa"
                }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "8px",
                    objectFit: "cover"
                  }}
                />

                <div style={{ lineHeight: "1.4", fontSize: "14px", color: "#333" }}>
                  <strong style={{ fontSize: "15px" }}>{item.name}</strong>
                 {/* <div style={{ color: "#777", margin: "4px 0" }}>{item.desc}</div> */}
                  <div style={{ fontWeight: "500" }}>Qty: {item.quantity}</div>
                  <div style={{ fontWeight: "500" }}>Price: {item.price}</div>
                </div>
              </div>
            ))}

          </div>

          {/* ============ BILL SUMMARY ============ */}
          <h3 style={{ color: "#333", marginBottom: "10px", fontWeight: "600" }}>
            Bill Summary
          </h3>

          <div style={{
            background: "#fff7f0",
            borderRadius: "10px",
            padding: "15px 20px",
            marginBottom: "20px",
            border: "1px solid #ffe2cc"
          }}>

            {/* Total */}
            <div style={styles.row}>
              <span style={styles.label}><BsCurrencyRupee /> Total Amount</span>
              <strong>₹{order.TotalAmount}</strong>
            </div>

            {/* Coupon Discount */}
            {order.CouponDiscount > 0 && (
              <div style={styles.row}>
                <span style={styles.label}><BsCurrencyRupee /> Coupon Discount</span>
                <strong>- ₹{order.CouponDiscount}</strong>
              </div>
            )}

            {/* Discount */}
            {order.DiscountAmount > 0 && (
              <div style={styles.row}>
                <span style={styles.label}><BsCurrencyRupee /> Manual Discount</span>
                <strong>- ₹{order.DiscountAmount}</strong>
              </div>
            )}

            {/* GST */}
            <div style={styles.row}>
              <span style={styles.label}><BsCurrencyRupee /> GST</span>
              <strong>₹{order.Gst}</strong>
            </div>

            {/* Net Amount */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "linear-gradient(90deg, #ff7f50, #ff6347)",
              padding: "12px 18px",
              borderRadius: "10px",
              color: "#fff",
              fontSize: "18px",
              fontWeight: "700"
            }}>
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <RiMoneyRupeeCircleFill size={22} /> Net Amount
              </span>
              <span>₹{order.NetAmount}</span>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
}

export default Orders;
