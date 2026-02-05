// import React, { useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { useDispatch, useSelector } from "react-redux";
// import { loginUser } from "./store";  // adjust path
// import { toast, ToastContainer } from "react-toastify";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { register, handleSubmit, formState: { errors } } = useForm();

//   const { loading, user, error } = useSelector((state) => state.login);

//   const submitHandler = (data) => {
//     dispatch(loginUser(data));

//   };


//   // 👉 Toast effects
//  useEffect(() => {
//   if (user) {
//     toast.success("Login Successful!", { autoClose: 2000 });
//     setTimeout(() => navigate("/"), 2000);
//     }
//    }, [user, navigate]);


//   useEffect(() => {
//     if (error) {
//       toast.error(error, {
//         autoClose: 2000
//       });
//     }
//   }, [error]);

//   return (
//     <div className="container mt-5" style={{ maxWidth: "480px" }}>
//       <ToastContainer />

//       <h2 className="mb-4 text-center">Login</h2>

//       <form onSubmit={handleSubmit(submitHandler)}>
        
//         {/* EMAIL */}
//         <div className="mb-3">
//           <label className="form-label">Email</label>
//           <input
//             type="email"
//             className="form-control"
//             {...register("email", { required: "Email is required" })}
//           />
//           {errors.email && (
//             <small className="text-danger">{errors.email.message}</small>
//           )}
//         </div>

//         {/* PASSWORD */}
//         <div className="mb-3">
//           <label className="form-label">Password</label>
//           <input
//             type="password"
//             className="form-control"
//             {...register("password", { required: "Password is required" })}
//           />
//           {errors.password && (
//             <small className="text-danger">{errors.password.message}</small>
//           )}
//         </div>

//         {/* SUBMIT BTN */}
//         <button
//           type="submit"
//           className="btn btn-primary w-100"
//           disabled={loading}
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "./store"; // adjust path
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const { loading, user, error } = useSelector((state) => state.login);

  const submitHandler = async (data) => {
    try {
      await dispatch(loginUser(data)).unwrap(); // handles success/failure properly
      reset(); // optional: reset form fields
    } catch (err) {
      // error handled via Redux state
    }
  };

  useEffect(() => {
    if (user) {
      toast.success("Login Successful!", { autoClose: 2000 });
      setTimeout(() => navigate("/"), 2000);
    }
  }, [user, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error, { autoClose: 2000 });
    }
  }, [error]);

  return (
    <div className="container mt-5" style={{ maxWidth: "480px" }}>
      <ToastContainer />

      <h2 className="mb-4 text-center">Login</h2>

      <form onSubmit={handleSubmit(submitHandler)}>
        {/* EMAIL */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter your email"
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && <small className="text-danger">{errors.email.message}</small>}
        </div>

        {/* PASSWORD */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter your password"
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && <small className="text-danger">{errors.password.message}</small>}
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
