import axios from 'axios';

const API_URL = 'https://api.spoonacular.com';
const API_KEY = process.env.REACT_APP_SPOONACULAR_API_KEY;

const api = axios.create({
  baseURL: API_URL,
  params: {
    apiKey: API_KEY,
  },
});

export const searchRecipes = async (query: string, number: number = 10) => {
  try {
    const response = await api.get('/recipes/complexSearch', {
      params: {
        query,
        number,
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error searching recipes:', error);
    throw error;
  }
};

export const searchByRecipeName = async (
  query: string,
  number: number = 10,
) => {
  try {
    const response = await api.get('/recipes/complexSearch', {
      params: {
        query,
        number,
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error searching by recipe name:', error);
    throw error;
  }
};

export const searchByCuisine = async (cuisine: string, number: number = 10) => {
  try {
    const response = await api.get('/recipes/complexSearch', {
      params: {
        cuisine,
        number,
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error searching by cuisine:', error);
    throw error;
  }
};

export const getRecipeDetails = async (id: number) => {
  try {
    const response = await api.get(`/recipes/${id}/information`);
    return response.data;
  } catch (error) {
    console.error('Error getting recipe details:', error);
    throw error;
  }
};
