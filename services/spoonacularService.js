import axios from 'axios';
import {SPOONACULAR_API_KEY} from '@env';

const api = axios.create({
  baseURL: 'https://api.spoonacular.com',
  params: {apiKey: SPOONACULAR_API_KEY},
});

const mapRecipe = r => {
  const ready = r.readyInMinutes || 30;
  const prep =
    r.preparationMinutes > 0 ? r.preparationMinutes : Math.round(ready * 0.4);
  const cook = r.cookingMinutes > 0 ? r.cookingMinutes : ready - prep;

  const steps = r.analyzedInstructions?.[0]?.steps || [];
  const instructions = steps.length
    ? steps.map(s => `${s.number}. ${s.step}`).join('\n')
    : (r.instructions || '').replace(/<[^>]*>/g, '').trim() ||
      'No instructions available.';

  return {
    id: r.id,
    title: r.title,
    cuisine: r.cuisines?.[0] || 'International',
    prepTimeMinutes: prep,
    cookTimeMinutes: cook,
    ingredients: (r.extendedIngredients || []).map(i => i.nameClean || i.name),
    isVegetarian: r.vegetarian || false,
    isVegan: r.vegan || false,
    instructions,
  };
};

export const searchByIngredients = async ingredients => {
  const {data: matches} = await api.get('/recipes/findByIngredients', {
    params: {
      ingredients: ingredients.join(','),
      number: 10,
      ranking: 1,
      ignorePantry: true,
    },
  });
  if (!matches.length) {
    return [];
  }
  const ids = matches.map(m => m.id).join(',');
  const {data: details} = await api.get('/recipes/informationBulk', {
    params: {ids},
  });
  return details.map(mapRecipe);
};

export const searchByRecipeName = async (query, number = 10) => {
  const {data: results} = await api.get('/recipes/complexSearch', {
    params: {
      query,
      number,
    },
  });
  const recipes = results.results || [];
  if (!recipes.length) {
    return [];
  }
  const ids = recipes.map(r => r.id).join(',');
  const {data: details} = await api.get('/recipes/informationBulk', {
    params: {ids},
  });
  return details.map(mapRecipe);
};

export const searchByCuisine = async (cuisine, number = 10) => {
  const {data: results} = await api.get('/recipes/complexSearch', {
    params: {
      cuisine,
      number,
    },
  });
  const recipes = results.results || [];
  if (!recipes.length) {
    return [];
  }
  const ids = recipes.map(r => r.id).join(',');
  const {data: details} = await api.get('/recipes/informationBulk', {
    params: {ids},
  });
  return details.map(mapRecipe);
};
