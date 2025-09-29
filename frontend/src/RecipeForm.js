import React, { useState, useEffect } from 'react';
import { api } from './api';

const RecipeForm = ({ onRecipeCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [instructions, setInstructions] = useState('');
  const [prepTime, setPrepTime] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [servings, setServings] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('categories/');
        setCategories(res.data);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !instructions || !prepTime || !cookTime || !servings) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      const payload = {
        title,
        description,
        instructions,
        prep_time: parseInt(prepTime),
        cook_time: parseInt(cookTime),
        servings: parseInt(servings),
        category: category || null,
      };

      await api.post('recipes/', payload);
      setError(null);

      setTitle('');
      setDescription('');
      setInstructions('');
      setPrepTime('');
      setCookTime('');
      setServings('');
      setCategory('');

      onRecipeCreated();
    } catch (err) {
      console.error('Recipe creation failed:', err.response ? err.response.data : err.message);
      setError('Recipe creation failed. Are you logged in?');
    }
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <h2>Add a New Recipe</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
        <textarea placeholder="Instructions" value={instructions} onChange={e => setInstructions(e.target.value)} required />
        <input type="number" placeholder="Prep Time (minutes)" value={prepTime} onChange={e => setPrepTime(e.target.value)} required />
        <input type="number" placeholder="Cook Time (minutes)" value={cookTime} onChange={e => setCookTime(e.target.value)} required />
        <input type="number" placeholder="Servings" value={servings} onChange={e => setServings(e.target.value)} required />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">Select Category (optional)</option>
          {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
        </select>
        <button type="submit">Add Recipe</button>
      </form>
    </div>
  );
};

export default RecipeForm;
