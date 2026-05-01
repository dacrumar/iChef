import axios from 'axios';

const spoonacularApi = axios.create({
  baseURL: 'https://api.spoonacular.com',
  params: {
    apiKey: 'YOUR_API_KEY_HERE',
  },
});

export default spoonacularApi;
