// // // import { useState } from "react";
// // // import { useDispatch } from "react-redux";
// // // import { applyCoupon } from "./store";

// // // function CouponApply() {
// // //   const [input, setInput] = useState("");
// // //   const dispatch = useDispatch();

// // //   const handleApply = () => {
// // //     dispatch(applyCoupon(input));
// // //   };

// // //   return (
// // //     <>
// // //       <input
// // //         type="text"
// // //         placeholder="Enter Coupon"
// // //         value={input}
// // //         onChange={(e) => setInput(e.target.value)}
// // //       />

// // //       <button onClick={handleApply}>Apply Coupon</button>
// // //     </>
// // //   );
// // // }

// // // export default CouponApply;
// // // import { useState } from "react";
// // // import { useDispatch } from "react-redux";
// // // import { applyCoupon } from "./store";

// // // function CouponApply() {
// // //   const [input, setInput] = useState("");
// // //   const dispatch = useDispatch();

// // //   const handleApply = () => {
// // //     dispatch(applyCoupon(input));
// // //   };

// // //   return (
// // //     <>
// // //       <input
// // //         id="couponInputBox"   // ⭐ IMPORTANT: Added this line
// // //         type="text"
// // //         placeholder="Enter Coupon"
// // //         value={input}
// // //         onChange={(e) => setInput(e.target.value)}
// // //         style={{
// // //           width: "70%",
// // //           padding: "10px",
// // //           borderRadius: "10px",
// // //           border: "1px solid #ccc",
// // //           marginRight: "10px",
// // //           fontSize: "16px"
// // //         }}
// // //       />

// // //       <button
// // //         onClick={handleApply}
// // //         style={{
// // //           padding: "10px 16px",
// // //           background: "#ff6f00",
// // //           color: "white",
// // //           border: "none",
// // //           borderRadius: "10px",
// // //           cursor: "pointer",
// // //           fontWeight: "bold"
// // //         }}
// // //       >
// // //         Apply Coupon
// // //       </button>
// // //     </>
// // //   );
// // // }

// // // export default CouponApply;


// // import { useState } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { applyCoupon } from "./store";

// // function CouponApply() {
// //   const [input, setInput] = useState("");
// //   const dispatch = useDispatch();

// //   const totalAmount = useSelector(
// //     (state) => state.cart.totalAmount
// //   );

// //   const handleApply = () => {
// //     dispatch(
// //       applyCoupon({
// //         code: input,
// //         totalAmount: totalAmount
// //       })
// //     );
// //   };

// //   return (
// //     <>
// //       <input
// //         id="couponInputBox"
// //         type="text"
// //         placeholder="Enter Coupon"
// //         value={input}
// //         onChange={(e) => setInput(e.target.value)}
// //         style={{
// //           width: "70%",
// //           padding: "10px",
// //           borderRadius: "10px",
// //           border: "1px solid #ccc",
// //           marginRight: "10px",
// //           fontSize: "16px"
// //         }}
// //       />

// //       <button
// //         onClick={handleApply}
// //         style={{
// //           padding: "10px 16px",
// //           background: "#ff6f00",
// //           color: "white",
// //           border: "none",
// //           borderRadius: "10px",
// //           cursor: "pointer",
// //           fontWeight: "bold"
// //         }}
// //       >
// //         Apply Coupon
// //       </button>
// //     </>
// //   );
// // }

// // export default CouponApply;

// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { applyCoupon } from "./store";

// function CouponApply() {
//   const [input, setInput] = useState("");
//   const dispatch = useDispatch();

//   const cartItems = useSelector((state) => state.cart);

//   // ✅ calculate total amount from cart array
//   const totalAmount = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const handleApply = () => {
//     dispatch(
//       applyCoupon({
//         code: input,
//         totalAmount
//       })
//     );
//   };

//   return (
//     <>
//       <input
//         id="couponInputBox"
//         type="text"
//         placeholder="Enter Coupon"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//         style={{
//           width: "70%",
//           padding: "10px",
//           borderRadius: "10px",
//           border: "1px solid #ccc",
//           marginRight: "10px",
//           fontSize: "16px"
//         }}
//       />

//       <button
//         onClick={handleApply}
//         style={{
//           padding: "10px 16px",
//           background: "#ff6f00",
//           color: "white",
//           border: "none",
//           borderRadius: "10px",
//           cursor: "pointer",
//           fontWeight: "bold"
//         }}
//       >
//         Apply Coupon
//       </button>
//     </>
//   );
// }

// export default CouponApply;


import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { applyCoupon } from "./store";

function CouponApply() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart);

  // ✅ CORRECT total calculation (remove ₹)
  const totalAmount = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const price = Number(item.price.replace("₹", ""));
      return sum + price * item.quantity;
    }, 0);
  }, [cartItems]);

  const handleApply = () => {
    dispatch(
      applyCoupon({
        code: input,
        totalAmount
      })
    );
  };

  return (
    <div style={{ marginTop: 15 }}>
      <input
        type="text"
        placeholder="Enter Coupon"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "70%",
          padding: "10px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          marginRight: "10px",
          fontSize: "16px"
        }}
      />

      <button
        onClick={handleApply}
        style={{
          padding: "10px 16px",
          background: "#ff6f00",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        Apply
      </button>
    </div>
  );
}

export default CouponApply;
