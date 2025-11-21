import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import SearchBox from "../components/SearchBox";
import "./Recipes.css";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => setRecipes(data.recipes));
  }, []);

  const filtered = recipes.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="recipes-page container">
      <h1>All Recipes</h1>
      <SearchBox search={search} setSearch={setSearch} />

      <div className="recipes-grid">
        {filtered.map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>
    </div>
  );
}
