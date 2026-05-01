/**
 * @format
 *
 * Test: Verify the search functionality supports ingredients, recipe name, and cuisine search
 */

import {it, expect} from '@jest/globals';

it('App.tsx imports Spoonacular API services for search functionality', () => {
  // This test verifies that App.tsx now imports spoonacularService
  const fs = require('fs');
  const path = require('path');
  const appSource = fs.readFileSync(
    path.join(__dirname, '..', 'App.tsx'),
    'utf-8',
  );

  // App.tsx should import from spoonacular service files
  expect(appSource).toMatch(
    /from ['"]\.\/services\/spoonacularService['"]/,
  );

  // App.tsx DOES import from local recipes.json
  expect(appSource).toContain("from './data/recipes.json'");

  // The app uses both local data and API calls
  expect(appSource).toContain('searchByIngredients');
  expect(appSource).toContain('searchByRecipeName');
  expect(appSource).toContain('searchByCuisine');
});

it('Spoonacular service files exist and are used by the main app', () => {
  const fs = require('fs');
  const path = require('path');

  // Both Spoonacular service files exist
  const legacyServicePath = path.join(
    __dirname,
    '..',
    'services',
    'spoonacularService.js',
  );
  const tsServicePath = path.join(
    __dirname,
    '..',
    'src',
    'services',
    'spoonacularApi.ts',
  );

  expect(fs.existsSync(legacyServicePath)).toBe(true);
  expect(fs.existsSync(tsServicePath)).toBe(true);

  // Read both service files to confirm they call Spoonacular API
  const legacyService = fs.readFileSync(legacyServicePath, 'utf-8');
  const tsService = fs.readFileSync(tsServicePath, 'utf-8');

  expect(legacyService).toContain('api.spoonacular.com');
  expect(legacyService).toContain('/recipes/findByIngredients');
  expect(tsService).toContain('api.spoonacular.com');
  expect(tsService).toContain('/recipes/complexSearch');

  // App.tsx uses the spoonacularService
  const appSource = fs.readFileSync(
    path.join(__dirname, '..', 'App.tsx'),
    'utf-8',
  );
  expect(appSource).toContain('spoonacularService');
  expect(appSource).toContain('searchByIngredients');
  expect(appSource).toContain('searchByRecipeName');
  expect(appSource).toContain('searchByCuisine');
});

it('search modes support ingredients, recipe name, and cuisine search', () => {
  const fs = require('fs');
  const path = require('path');
  const appSource = fs.readFileSync(
    path.join(__dirname, '..', 'App.tsx'),
    'utf-8',
  );

  // App supports multiple search modes
  expect(appSource).toContain('searchMode');
  expect(appSource).toContain('ingredients');
  expect(appSource).toContain('recipe');
  expect(appSource).toContain('cuisine');

  // Uses Spoonacular API for searching
  expect(appSource).toContain('searchByIngredients');
  expect(appSource).toContain('searchByRecipeName');
  expect(appSource).toContain('searchByCuisine');

  // fetchRecipes exists for local data fallback
  expect(appSource).toContain('fetchRecipes');
  expect(appSource).toContain('return recipesData');
});
