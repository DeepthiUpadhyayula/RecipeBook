import React, { useState, useEffect } from 'react';
import { api } from './api';
import RecipeForm from './RecipeForm';
import Login from './Login';
import './App.css';

const RecipeApp = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);

  const fetchRecipes = async () => {
    try {
      const response = await api.get('recipes/');
      setRecipes(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch recipes. Ensure Django server is running.');
      setLoading(false);
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const deleteRecipe = async (id) => {
    if (!window.confirm(`Are you sure you want to delete Recipe ID ${id}?`)) return;
    try {
      await api.delete(`recipes/${id}/`);
      setRecipes(recipes.filter(recipe => recipe.id !== id));
    } catch (err) {
      alert('Deletion failed. You must be logged in.');
      console.error(err.response ? err.response.data : err.message);
    }
  };

  const handleNewRecipe = () => fetchRecipes();

  const handleLoginSuccess = () => setLoggedIn(true);

  if (loading) return <div>Loading recipes...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div className="container">
      <h1>Recipe Book</h1>

      {!loggedIn && <Login onLoginSuccess={handleLoginSuccess} />}
      {loggedIn && <RecipeForm onRecipeCreated={handleNewRecipe} />}

      <h2>Existing Recipes ({recipes.length})</h2>
      <div className="recipe-list">
        {recipes.length === 0 ? <p>No recipes found. Create one above!</p> :
          recipes.map(recipe => (
            <div key={recipe.id} className="recipe-card">
              <h3>{recipe.title} (ID: {recipe.id})</h3>
              <p><strong>Category:</strong> {recipe.category_name || 'N/A'}</p>
              <p><strong>Cook Time:</strong> {recipe.cook_time} min</p>
              <p><strong>By:</strong> {recipe.created_by_username}</p>
              <p>{recipe.description}</p>
              <button onClick={() => deleteRecipe(recipe.id)}>Delete</button>
            </div>
          ))}
      </div>
    </div>
  );
};

export default RecipeApp;
