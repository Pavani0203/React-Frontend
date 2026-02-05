import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Deserts from "./Deserts";
import AboutUs from "./AboutUs";
import ContactUs from "./ContactUs";
import Cart from "./Cart";
import Orders from "./Orders";
import Register from "./Register";
import Login from "./login";

import "./navbar.css";

import { 
  FaHome, FaLeaf, FaDrumstickBite, FaIceCream, 
  FaInfoCircle, FaPhone, FaBoxOpen, FaUserPlus, 
  FaSignInAlt, FaShoppingCart, FaUtensils, FaSignOutAlt
} from "react-icons/fa";
import { logout } from "./store";

// 👉 CORRECT IMPORT (very important)
//import { logout } from "./store/loginSlice";

function App() {
  const dispatch = useDispatch();

  // 🔥 token from redux store
  const token = useSelector(state => state.login.token);

  const cartCount = useSelector(state =>
    state.cart.reduce((t, i) => t + i.quantity, 0)
  );

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <>
      <ToastContainer />

      <BrowserRouter>
        <nav className="glass-navbar">

          <div className="logo">
            <FaUtensils style={{ marginRight: "8px", color: "#ff5722" }} />
            FoodFusion
          </div>

          <div className="menu">
            <Link to="/"><FaHome /> Home</Link>
            <Link to="/veg"><FaLeaf /> Veg</Link>
            <Link to="/nonVeg"><FaDrumstickBite /> Non-Veg</Link>
            <Link to="/deserts"><FaIceCream /> Deserts</Link>
            <Link to="/aboutUs"><FaInfoCircle /> About</Link>
            <Link to="/contactUs"><FaPhone /> Contact</Link>
            <Link to="/orders"><FaBoxOpen /> Orders</Link>

            {/* ⭐ Show conditionally based on login */}
            {!token ? (
              <>
                <Link to="/register"><FaUserPlus /> Register</Link>
                <Link to="/login"><FaSignInAlt /> Login</Link>
              </>
            ) : (
              <button 
                onClick={handleLogout}
                className="logout-btn"
              >
                <FaSignOutAlt /> Logout
              </button>
            )}
          </div>

          <div className="cart-box">
            <Link to="/cart">
              <FaShoppingCart /> Cart <span>{cartCount}</span>
            </Link>
          </div>

        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonVeg" element={<NonVeg />} />
          <Route path="/deserts" element={<Deserts />} />
          <Route path="/aboutUs" element={<AboutUs />} />
          <Route path="/contactUs" element={<ContactUs />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;
