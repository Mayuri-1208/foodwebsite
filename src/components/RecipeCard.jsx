import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./RecipeCard.css";

export default function RecipeCard({ recipe }) {
  const { addToCart } = useCart();

  return (
    <div className="gokart-card">
      <img src={recipe.image} alt={recipe.name} className="gokart-img" />
      <div className="gokart-content">
        <h3 className="gokart-title">{recipe.name}</h3>
        <p className="gokart-desc">{recipe.description?.slice(0, 60)}...</p>
        <p className="gokart-price">₹{recipe.price || recipe.calories || 100}</p>
        <div className="gokart-buttons">
          <Link to={`/recipes/${recipe.id}`} className="view-btn">View More</Link>
          <button
            className="add-btn"
            onClick={() =>
              addToCart({
                id: recipe.id,
                title: recipe.name,
                image: recipe.image,
                price: recipe.price || recipe.calories || 100,
                cuisine: recipe.cuisine
              })
            }
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
