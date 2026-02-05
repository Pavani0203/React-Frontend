import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Swal from "sweetalert2";
import { registerUser } from "./store"; // your thunk
import { useNavigate } from "react-router-dom";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Get Redux state
  const { loading, message, error } = useSelector((state) => state.auth);

  // Submit logic
  const submitLogic = async (data) => {
    try {
      await dispatch(registerUser(data)).unwrap(); // handles thunk rejection
    } catch (err) {
      // error handled by Redux state and SweetAlert
    }
  };

  // Watch for message/error changes and show SweetAlert
  useEffect(() => {
    if (message) {
      Swal.fire({
        icon: "success",
        title: "Success",
        text: message,
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        reset(); // reset form
        navigate("/login"); // redirect after success
      });
    }

    if (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error,
      });
    }
  }, [message, error, reset, navigate]);

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h3 className="text-center mb-4">User Registration</h3>

      <form onSubmit={handleSubmit(submitLogic)}>
        {/* USERNAME */}
        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Username"
            {...register("username", {
              required: "Username is required",
              pattern: {
                value: /^[a-zA-Z0-9_]{4,15}$/,
                message: "4–15 chars, letters, numbers, underscore only",
              },
            })}
          />
          {errors.username && (
            <small className="text-danger">{errors.username.message}</small>
          )}
        </div>

        {/* EMAIL */}
        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Email"
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          {errors.email && (
            <small className="text-danger">{errors.email.message}</small>
          )}
        </div>

        {/* PASSWORD */}
        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Password"
            type="password"
            {...register("password", {
              required: "Password is required",
              pattern: {
                value: /^(?=.*[A-Z])(?=.*\d).{6,20}$/,
                message: "6–20 chars, 1 uppercase, 1 number",
              },
            })}
          />
          {errors.password && (
            <small className="text-danger">{errors.password.message}</small>
          )}
        </div>

        {/* PHONE */}
        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Phone"
            type="text"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[6-9]\d{9}$/,
                message: "Enter valid 10-digit Indian mobile number",
              },
            })}
          />
          {errors.phone && (
            <small className="text-danger">{errors.phone.message}</small>
          )}
        </div>

        {/* ADDRESS */}
        <div className="mb-3">
          <textarea
            className="form-control"
            placeholder="Address"
            rows="3"
            {...register("address", {
              required: "Address is required",
              minLength: {
                value: 5,
                message: "Address must be at least 5 characters",
              },
            })}
          />
          {errors.address && (
            <small className="text-danger">{errors.address.message}</small>
          )}
        </div>

        {/* SUBMIT BUTTON */}
        <button className="btn btn-primary w-100" type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}

export default Register;

