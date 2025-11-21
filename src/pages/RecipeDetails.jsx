import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import "./RecipeDetails.css";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://dummyjson.com/recipes/${id}`)
      .then((res) => res.json())
      .then((data) => setRecipe(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!recipe) return <h2>Loading...</h2>;

  const price = recipe.price || recipe.calories || 100;

  return (
    <div className="details-wrapper">
      <div className="details-card">
        <div className="details-img-box">
          <img src={recipe.image} alt={recipe.name || "Recipe Image"} className="details-img" />
        </div>

        <div className="details-content">
          <h1 className="details-title">{recipe.name}</h1>
          <p className="details-price">₹{price}</p>
          <p className="details-cuisine"><strong>Cuisine:</strong> {recipe.cuisine}</p>

          <h3>Ingredients</h3>
          <ul className="details-list">
            {recipe.ingredients.map((i, index) => (
              <li key={index}>{i}</li>
            ))}
          </ul>

          <h3>Instructions</h3>
          <p className="details-instructions">{recipe.instructions}</p>

          <div className="details-buttons">
            <button
              className="add-btn"
              onClick={() =>
                addToCart({
                  id: recipe.id,
                  title: recipe.name,
                  image: recipe.image,
                  price: price,
                  cuisine: recipe.cuisine
                })
              }
            >
              Add to Cart
            </button>

            <Link to="/recipes" className="back-btn">Back</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
