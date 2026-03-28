import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const getRecipes = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/recipes`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Error fetching recipes");
        }

        setRecipes(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getRecipes();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Recipes</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recipes.map((recipe) => (
          <Link
            key={recipe._id}
            to={`/recipes/${recipe._id}`}
            className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold">{recipe.title}</h2>
            <p className="text-sm text-gray-500">
              {recipe.category} • {recipe.difficulty}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Recipes;