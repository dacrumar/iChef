export interface Recipe {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  summary: string;
}

export interface RecipeDetails extends Recipe {
  extendedIngredients: {
    name: string;
    amount: number;
    unit: string;
  }[];
  instructions: string;
  nutrients: {
    name: string;
    amount: number;
    unit: string;
  }[];
}
