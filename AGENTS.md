# iChef - React Native Cookbook App

## Project Overview
A React Native mobile application that displays daily recipes with ingredients, instructions, and YouTube video tutorials.

## Tech Stack
- **Framework**: React Native
- **Language**: JavaScript/TypeScript
- **HTTP Client**: Axios
- **Environment Variables**: react-native-config (@env)
- **External APIs**: YouTube Data API v3

## Project Structure

```
iChef/
├── src/
│   └── App.js                 # Main application entry point
├── components/
│   ├── DailyRecipes.js        # Recipe card list component
│   └── RecipeDetail.js        # Recipe detail view with video
├── services/
│   ├── youtubeService.js      # YouTube API integration
│   └── spoonacularService.js  # Spoonacular API integration
├── data/
│   └── recipes.json           # Local recipe data (12 recipes)
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies
```

## Components

### DailyRecipes.js
- Displays a scrollable list of recipe cards
- Each card shows:
  - Recipe title and cuisine
  - Vegetarian/Vegan badges
  - Prep time and cook time
  - Ingredients list
  - "View Recipe" button
- Props: `recipes` (array), `onViewRecipe` (callback)

### RecipeDetail.js
- Shows detailed recipe information
- Features:
  - Cuisine, vegetarian, vegan badges
  - Time breakdown (prep, cook, total)
  - YouTube video tutorial search
  - Ingredients list with bullet points
  - Cooking instructions
  - Back navigation button
- Props: `recipe` (object), `onBack` (callback)

## Services

### youtubeService.js
- Searches YouTube for recipe videos
- Uses YouTube Data API v3
- Searches for: `[recipeName] recipe how to make`
- Filters for medium-length videos
- Returns: `id`, `title`, `thumbnail`, `url`
- Environment variable: `YOUTUBE_API_KEY`

### spoonacularService.js
- Additional recipe service (implementation details not shown)

## Data Model

Recipe Object:
```json
{
  "id": Number,
  "title": String,
  "cuisine": String,
  "prepTimeMinutes": Number,
  "cookTimeMinutes": Number,
  "ingredients": String[],
  "isVegetarian": Boolean,
  "isVegan": Boolean,
  "instructions": String
}
```

Cuisines: Italian, Asian, Mexican, Mediterranean, American

## Styling
- Primary color: `#a15b3e` (chocolate brown)
- Background: `#f5f5f5` (light gray)
- Cards: White with shadows
- Badges: Green for vegetarian, Blue for vegan

## Environment Variables Required
- `YOUTUBE_API_KEY` - YouTube Data API v3 key

## Running the App
```bash
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## Current State
- Main `App.js` currently imports a `SearchBar` component (not yet created)
- Recipe data available locally in `data/recipes.json` (12 recipes)
- YouTube integration functional for video search

## Future Considerations
- Implement SearchBar component
- Decide between local data vs API-based recipes
- Add search/filter functionality
- Consider adding user favorites/bookmarks
