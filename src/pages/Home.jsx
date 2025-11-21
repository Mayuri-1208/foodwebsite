import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-hero">
        <div className="overlay"></div>

        <div className="home-content">
          <h1>Discover the Best Food Near You 🍽️</h1>
          <p>Order delicious meals from top restaurants, delivered hot & fast!</p>

          <div className="home-buttons">
            <button
              className="btn primary"
              onClick={() => navigate("/recipes")}
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
