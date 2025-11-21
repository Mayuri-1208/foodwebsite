import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <h2 className="logo">🍽️ FoodiO</h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/recipes">Recipes</Link></li>
        <li>
          <Link to="/cart" className="cart-icon">
            <i className="fa-solid fa-cart-shopping"></i>
            {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
