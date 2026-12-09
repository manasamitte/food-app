
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import SignIn from "./SignIn";
import SignUp from "./SignUp";
import Cart from "./Cart";

import { useSelector } from "react-redux";
import "./App.css";

function App() {
  let cartItems = useSelector((globalState) => globalState.cart);

  return (
    <BrowserRouter>
      <nav className="navbar">

        <Link to="/home" className="logo">
          🍽️ Foodies
        </Link>

        <div className="nav-links">
          <Link to="/home">🏠 Home</Link>

          <Link to="/veg">🥗 Veg</Link>

          <Link to="/nonveg">🍗 Non-Veg</Link>

          <Link to="/aboutus">ℹ️ About Us</Link>


          <Link to="/signin">🔑 Sign In</Link>

          <Link to="/signup">👤 Sign Up</Link>

          <Link to="/cart" className="cart-link">
            🛒 Cart
            <span className="cart-count">{cartItems.length}</span>
          </Link>
        </div>

      </nav>

      <div className="page-content">
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
