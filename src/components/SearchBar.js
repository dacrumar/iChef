import React, { useState } from 'react';
import spoonacularApi from '../services/spoonacularService.js'
      }
    };

  const handleAddIngredient = () => {
    if (newIngredient.trim()) {
      setIngredients([...ingredients, newIngredient.trim()]);
      setNewIngredient('');
    }
  };

  const handleSearch = async () => {
    if (ingredients.length === 0) return;

    try {
      const response = await spoonacularApi.get('/recipes/complexSearch', {
        params: {
          ingredients: ingredients.join(',')
        }
      });
      setResults(response.data.results);
      setError(null);
    } catch (err) {
      setError('Failed to fetch recipes. Check your API key and internet connection.');
      setResults(null);
    }
  };

  return (
    <div>
       <div>
         <input
           type="text"
           value={newIngredient}
           onChange={(e) => setNewIngredient(e.target.value)}
           placeholder="Enter ingredient"
         />
         <button onClick={handleAddIngredient}>Add</button>
         <button onClick={handleSearch}>Search Recipes</button>
       </div>
       <ul>
         {ingredients.map((ingredient, index) => (
           <li key={index}>{ingredient}</li>
         ))}
       </ul>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {results && (
        <div>
          <h3>Results:</h3>
          <ul>
            {results.map((item) => (
              <li key={item.id}>{item.title}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchBar;