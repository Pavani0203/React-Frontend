
import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  placeOrder
} from "./store";

import CouponApply from "./CouponApply";
import SendOrderEmail from "./SendOrderEmail";
import { Coupons } from "./Coupons";

import { QRCodeCanvas } from "qrcode.react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ cart is ARRAY
  const cartItems = useSelector((state) => state.cart) || [];

  const { discount: couponDiscount, applied, message } = useSelector(
    (state) => state.coupon
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const [discountPer, setDiscount] = useState(0);
  const [customerEmail, setCustomerEmail] = useState("");
  const [showQR, setShowQR] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("upi");

  /* ---------------- CALCULATIONS ---------------- */

  const {
    totalAmount,
    discountAmount,
    priceAfterDiscount,
    couponDiscountAmount,
    gst,
    netAmount
  } = useMemo(() => {
    const totalAmount = cartItems.reduce((sum, item) => {
      const price = parseInt(item.price.replace("₹", ""));
      return sum + price * item.quantity;
    }, 0);

    const discountAmount = (discountPer * totalAmount) / 100;
    const priceAfterDiscount = totalAmount - discountAmount;

    const couponDiscountAmount = applied
      ? (priceAfterDiscount * couponDiscount) / 100
      : 0;

    const gst = ((priceAfterDiscount - couponDiscountAmount) * 18) / 100;

    const netAmount =
      priceAfterDiscount - couponDiscountAmount + gst;

    return {
      totalAmount,
      discountAmount,
      priceAfterDiscount,
      couponDiscountAmount,
      gst,
      netAmount
    };
  }, [cartItems, discountPer, applied, couponDiscount]);

  /* ---------------- PAYMENT ---------------- */

  const upi_id = "9553565569@ybl";
  const payer_name = "Pavani";
  const upiLink = `upi://pay?pa=${upi_id}&pn=${payer_name}&am=${netAmount.toFixed(
    2
  )}&cu=INR`;

  /* ---------------- CHECKOUT ---------------- */

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    const orderData = {
      items: cartItems,
      TotalAmount: totalAmount,
      DiscountAmount: discountAmount,
      CouponDiscount: couponDiscountAmount,
      Gst: gst,
      NetAmount: netAmount,
      PaymentMethod: paymentMethod,
      OrderDate: new Date()
    };

    Swal.fire({
      title: "Confirm Order?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Place Order"
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(placeOrder(orderData));
        Swal.fire("Success!", "Order placed successfully", "success");
        navigate("/orders");
      }
    });
  };

  if (cartItems.length === 0) {
    return <h2 style={{ textAlign: "center" }}>🛒 Cart is Empty</h2>;
  }

  /* ---------------- UI ---------------- */

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto" }}>
      <h2>🛒 Your Cart</h2>

      {cartItems.map((item) => (
        <div key={item.id} style={itemStyle}>
          <img src={item.img} alt={item.name} style={imgStyle} />

          <div style={{ flex: 1 }}>
            <h3>{item.name}</h3>
            <p>₹{item.price.replace("₹", "")}</p>

            <button
              onClick={() => dispatch(removeFromCart(item))}
              style={removeBtn}
            >
              Remove
            </button>
          </div>

          <div style={qtyBox}>
            <button onClick={() => dispatch(decrementQuantity(item))}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(incrementQuantity(item))}>+</button>
          </div>
        </div>
      ))}

      {/* ---------------- AVAILABLE COUPONS ---------------- */}
      <div style={billCard}>
        <h3>Available Coupons</h3>

        {Object.entries(Coupons).map(([code, data]) => (
          <p key={code}>
            <strong>{code}</strong> – Get {data.discount}% off on orders above ₹
            {data.minAmount}
          </p>
        ))}
      </div>

      {/* ---------------- COUPON APPLY ---------------- */}
      <CouponApply />

      {/* ---------------- BILL ---------------- */}
      <div style={billCard}>
        <p>Item Total: ₹{totalAmount}</p>
        <p>Discount: -₹{discountAmount.toFixed(2)}</p>

        {applied && (
          <p style={{ color: "green" }}>
            Coupon ({couponDiscount}%): -₹
            {couponDiscountAmount.toFixed(2)}
          </p>
        )}

        {message && (
          <p style={{ color: applied ? "green" : "red" }}>{message}</p>
        )}

        <p>GST (18%): ₹{gst.toFixed(2)}</p>
        <hr />
        <h3>Net Amount: ₹{netAmount.toFixed(2)}</h3>
      </div>

      {/* ---------------- EMAIL ---------------- */}
      <input
        type="email"
        placeholder="Enter Email"
        value={customerEmail}
        onChange={(e) => setCustomerEmail(e.target.value)}
      />

      <SendOrderEmail
        cartItems={cartItems}
        netAmount={netAmount}
        tax={gst}
        totalAmount={totalAmount}
        customerEmail={customerEmail}
      />

      {/* ---------------- PAYMENT ---------------- */}
      <div style={billCard}>
        <label>
          <input
            type="radio"
            checked={paymentMethod === "upi"}
            onChange={() => setPaymentMethod("upi")}
          />
          UPI
        </label>

        <label>
          <input
            type="radio"
            checked={paymentMethod === "cod"}
            onChange={() => setPaymentMethod("cod")}
          />
          COD
        </label>

        {paymentMethod === "upi" && (
          <>
            <button onClick={() => setShowQR(true)}>Show QR</button>
            {showQR && <QRCodeCanvas value={upiLink} size={200} />}
          </>
        )}
      </div>

      <button onClick={handleCheckout} style={checkoutBtn}>
        Checkout
      </button>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const itemStyle = {
  display: "flex",
  background: "#fff",
  padding: 15,
  marginBottom: 10,
  borderRadius: 10
};

const imgStyle = { width: 80, height: 80, borderRadius: 8 };
const removeBtn = { color: "red", border: "none", background: "none" };

const qtyBox = {
  display: "flex",
  alignItems: "center",
  gap: 10
};

const billCard = {
  background: "#fff",
  padding: 20,
  marginTop: 20,
  borderRadius: 10
};

const checkoutBtn = {
  width: "100%",
  padding: 15,
  marginTop: 20,
  background: "#28a745",
  color: "#fff",
  border: "none",
  fontSize: 18
};

export default Cart;
