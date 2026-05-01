import * as React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  BackHandler,
  SafeAreaView,
} from 'react-native';
import DailyRecipes from './components/DailyRecipes';
import RecipeDetail from './components/RecipeDetail';
import recipesData from './data/recipes.json';
import {
  searchByIngredients,
  searchByRecipeName,
  searchByCuisine,
} from './services/spoonacularService';

export const fetchRecipes = async () => {
  return recipesData;
};

export default function App() {
  const [recipes, setRecipes] = React.useState([]);
  const [filteredRecipes, setFilteredRecipes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [ingredientInput, setIngredientInput] = React.useState('');
  const [selectedCuisine, setSelectedCuisine] = React.useState('All');
  const [showVegetarian, setShowVegetarian] = React.useState(false);
  const [showVegan, setShowVegan] = React.useState(false);
  const [selectedRecipe, setSelectedRecipe] = React.useState(null);
  const [apiSearching, setApiSearching] = React.useState(false);
  const [apiError, setApiError] = React.useState<string | null>(null);
  const [isApiResults, setIsApiResults] = React.useState(false);
  const [searchMode, setSearchMode] = React.useState<
    'ingredients' | 'recipe' | 'cuisine'
  >('ingredients');
  const [recipeNameInput, setRecipeNameInput] = React.useState('');
  const [cuisineInput, setCuisineInput] = React.useState('');
  const inputRef = React.useRef<TextInput>(null);
  const [showFilters, setShowFilters] = React.useState(true);

  const cuisines = ['All', ...new Set(recipesData.map(r => r.cuisine))];

  const parseIngredients = (input: string): string[] => {
    return input
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);
  };

  React.useEffect(() => {
    const loadRecipes = async () => {
      try {
        setLoading(true);
        const data = await fetchRecipes();
        setRecipes(data);
        setFilteredRecipes(data);
        setError(null);
      } catch (e) {
        setError('Failed to load recipes. Please try again.');
        console.error('Failed to load recipes:', e);
      } finally {
        setLoading(false);
      }
    };
    loadRecipes();
  }, []);

  React.useEffect(() => {
    let filtered = recipes;

    const addedIngredients = parseIngredients(ingredientInput);
    if (addedIngredients.length > 0) {
      const normalizedIngredients = addedIngredients.map(i => i.toLowerCase());
      filtered = filtered.filter(r =>
        normalizedIngredients.every(ingredient =>
          r.ingredients.some(ri => ri.toLowerCase().includes(ingredient)),
        ),
      );
    }

    if (selectedCuisine !== 'All') {
      filtered = filtered.filter(r => r.cuisine === selectedCuisine);
    }

    if (showVegetarian) {
      filtered = filtered.filter(r => r.isVegetarian);
    }

    if (showVegan) {
      filtered = filtered.filter(r => r.isVegan);
    }

    setFilteredRecipes(filtered);
  }, [recipes, ingredientInput, selectedCuisine, showVegetarian, showVegan]);

  React.useEffect(() => {
    if (Platform.OS !== 'android' || !selectedRecipe) {
      return;
    }

    const onBackPress = () => {
      if (selectedRecipe) {
        handleBackToList();
        return true;
      }
      return false;
    };

    BackHandler.addEventListener('hardwareBackPress', onBackPress);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    };
  }, [selectedRecipe]);

  const clearIngredients = () => {
    setIngredientInput('');
  };

  const handleViewRecipe = recipe => {
    setSelectedRecipe(recipe);
  };

  const handleBackToList = () => {
    setSelectedRecipe(null);
  };

  const clearFilters = () => {
    setIngredientInput('');
    setSelectedCuisine('All');
    setShowVegetarian(false);
    setShowVegan(false);
    setIsApiResults(false);
    setApiError(null);
    setRecipes(recipesData);
    setRecipeNameInput('');
    setCuisineInput('');
  };

  const handleSearch = async () => {
    if (searchMode === 'ingredients') {
      const ingredients = parseIngredients(ingredientInput);
      if (ingredients.length === 0) {
        return;
      }
      setApiSearching(true);
      setApiError(null);
      try {
        const results = await searchByIngredients(ingredients);
        setRecipes(results);
        setIsApiResults(true);
      } catch {
        setApiError(
          'Could not fetch recipes. Check your connection and try again.',
        );
      } finally {
        setApiSearching(false);
      }
    } else if (searchMode === 'recipe') {
      if (!recipeNameInput.trim()) {
        return;
      }
      setApiSearching(true);
      setApiError(null);
      try {
        const results = await searchByRecipeName(recipeNameInput);
        setRecipes(results);
        setIsApiResults(true);
      } catch {
        setApiError(
          'Could not fetch recipes. Check your connection and try again.',
        );
      } finally {
        setApiSearching(false);
      }
    } else if (searchMode === 'cuisine') {
      if (!cuisineInput.trim()) {
        return;
      }
      setApiSearching(true);
      setApiError(null);
      try {
        const results = await searchByCuisine(cuisineInput);
        setRecipes(results);
        setIsApiResults(true);
      } catch {
        setApiError(
          'Could not fetch recipes. Check your connection and try again.',
        );
      } finally {
        setApiSearching(false);
      }
    }
  };

  const activeFilterCount = [
    selectedCuisine !== 'All',
    showVegetarian,
    showVegan,
    parseIngredients(ingredientInput).length > 0,
  ].filter(Boolean).length;

  if (selectedRecipe) {
    return <RecipeDetail recipe={selectedRecipe} onBack={handleBackToList} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}>
        <View style={styles.headerSection}>
          <Text style={styles.header}>Chef's Recipe Book</Text>

          <View style={styles.searchModeContainer}>
            <TouchableOpacity
              style={[
                styles.searchModeTab,
                searchMode === 'ingredients' && styles.searchModeTabActive,
              ]}
              onPress={() => setSearchMode('ingredients')}>
              <Text
                style={[
                  styles.searchModeText,
                  searchMode === 'ingredients' && styles.searchModeTextActive,
                ]}>
                By Ingredient
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.searchModeTab,
                searchMode === 'recipe' && styles.searchModeTabActive,
              ]}
              onPress={() => setSearchMode('recipe')}>
              <Text
                style={[
                  styles.searchModeText,
                  searchMode === 'recipe' && styles.searchModeTextActive,
                ]}>
                By Recipe Name
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.searchModeTab,
                searchMode === 'cuisine' && styles.searchModeTabActive,
              ]}
              onPress={() => setSearchMode('cuisine')}>
              <Text
                style={[
                  styles.searchModeText,
                  searchMode === 'cuisine' && styles.searchModeTextActive,
                ]}>
                By Cuisine
              </Text>
            </TouchableOpacity>
          </View>

          {searchMode === 'ingredients' && (
            <>
              <Text style={styles.multiIngredientLabel}>
                Search recipes by ingredient:
              </Text>
              <View style={styles.inputRow}>
                <TextInput
                  ref={inputRef}
                  style={styles.ingredientInput}
                  placeholder="e.g. onion, butter, chicken"
                  placeholderTextColor="#999"
                  value={ingredientInput}
                  onChangeText={setIngredientInput}
                  returnKeyType="done"
                  accessibilityLabel="Enter ingredients"
                />
              </View>
            </>
          )}

          {searchMode === 'recipe' && (
            <>
              <Text style={styles.multiIngredientLabel}>
                Search recipes by name:
              </Text>
              <View style={styles.inputRow}>
                <TextInput
                  ref={inputRef}
                  style={styles.ingredientInput}
                  placeholder="e.g. pasta, salad, cake..."
                  placeholderTextColor="#999"
                  value={recipeNameInput}
                  onChangeText={setRecipeNameInput}
                  returnKeyType="done"
                  accessibilityLabel="Search by recipe name"
                />
              </View>
            </>
          )}

          {searchMode === 'cuisine' && (
            <>
              <Text style={styles.multiIngredientLabel}>
                Search recipes by cuisine type:
              </Text>
              <View style={styles.inputRow}>
                <TextInput
                  ref={inputRef}
                  style={styles.ingredientInput}
                  placeholder="e.g. italian, mexican, chinese..."
                  placeholderTextColor="#999"
                  value={cuisineInput}
                  onChangeText={setCuisineInput}
                  returnKeyType="done"
                  accessibilityLabel="Search by cuisine"
                />
              </View>
            </>
          )}

          {apiError && <Text style={styles.apiErrorText}>{apiError}</Text>}
          {isApiResults && !apiSearching && (
            <View style={styles.apiResultsBanner}>
              <Text style={styles.apiResultsText}>
                {searchMode === 'ingredients'
                  ? `Spoonacular results for: ${ingredientInput}`
                  : searchMode === 'recipe'
                  ? `Spoonacular results for: ${recipeNameInput}`
                  : `Spoonacular results for cuisine: ${cuisineInput}`}
              </Text>
            </View>
          )}

          <View style={styles.searchButtonRow}>
            <TouchableOpacity
              style={[
                styles.searchButton,
                apiSearching && styles.searchButtonDisabled,
              ]}
              onPress={handleSearch}
              disabled={apiSearching}
              accessibilityLabel="Search recipes">
              <Text style={styles.searchButtonText}>
                {apiSearching ? 'Searching...' : 'Search Recipes'}
              </Text>
            </TouchableOpacity>
            {(ingredientInput.trim() ||
              searchMode === 'recipe' ||
              searchMode === 'cuisine') && (
              <TouchableOpacity
                style={styles.clearIngredientsButton}
                onPress={clearIngredients}
                accessibilityLabel="Clear all">
                <Text style={styles.clearIngredientsText}>Clear All</Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            style={styles.filterToggle}
            onPress={() => setShowFilters(!showFilters)}
            accessibilityLabel="Toggle cuisine filters visibility">
            <Text style={styles.filterToggleText}>
              {showFilters ? '▲' : '▼'} Filters
            </Text>
            {activeFilterCount > 0 && (
              <View style={styles.filterToggleBadge}>
                <Text style={styles.filterToggleBadgeText}>
                  {activeFilterCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {showFilters && (
            <View style={styles.filterRow}>
              {cuisines.map(cuisine => (
                <TouchableOpacity
                  key={cuisine}
                  style={[
                    styles.chip,
                    selectedCuisine === cuisine && styles.chipActive,
                  ]}
                  onPress={() => setSelectedCuisine(cuisine)}
                  accessibilityLabel={`Filter by ${cuisine} cuisine`}>
                  <Text
                    style={[
                      styles.chipText,
                      selectedCuisine === cuisine && styles.chipTextActive,
                    ]}>
                    {cuisine}
                  </Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={[styles.chip, showVegetarian && styles.chipActive]}
                onPress={() => {
                  setShowVegetarian(!showVegetarian);
                  setShowVegan(false);
                }}
                accessibilityLabel="Filter vegetarian recipes">
                <Text
                  style={[
                    styles.chipText,
                    showVegetarian && styles.chipTextActive,
                  ]}>
                  Vegetarian
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.chip, showVegan && styles.chipActive]}
                onPress={() => {
                  setShowVegan(!showVegan);
                  setShowVegetarian(false);
                }}
                accessibilityLabel="Filter vegan recipes">
                <Text
                  style={[styles.chipText, showVegan && styles.chipTextActive]}>
                  Vegan
                </Text>
              </TouchableOpacity>
              {activeFilterCount > 0 && (
                <TouchableOpacity
                  style={styles.clearButton}
                  onPress={clearFilters}>
                  <Text style={styles.clearText}>
                    Clear ({activeFilterCount})
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>

        <View style={styles.listContainer}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#a15b3e" />
              <Text style={styles.loadingText}>Loading recipes...</Text>
            </View>
          ) : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={() => {
                  setLoading(true);
                  setError(null);
                }}>
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : filteredRecipes.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No recipes found.</Text>
              <TouchableOpacity
                style={styles.clearButton}
                onPress={clearFilters}>
                <Text style={styles.clearText}>Clear Filters</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <DailyRecipes
              recipes={filteredRecipes}
              onViewRecipe={handleViewRecipe}
            />
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  keyboardView: {
    flex: 1,
  },
  headerSection: {
    paddingTop: 16,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  searchModeContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 8,
  },
  searchModeTab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
  },
  searchModeTabActive: {
    backgroundColor: '#a15b3e',
  },
  searchModeText: {
    fontSize: 13,
    color: '#555',
    fontWeight: '500',
    textAlign: 'center',
  },
  searchModeTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  multiIngredientLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    fontWeight: '600',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  ingredientInput: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
    gap: 6,
  },
  ingredientChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  ingredientChipText: {
    fontSize: 14,
    color: '#1565c0',
    fontWeight: '500',
  },
  removeIcon: {
    fontSize: 18,
    color: '#1565c0',
    marginLeft: 6,
    fontWeight: 'bold',
  },
  searchButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    marginBottom: 10,
  },
  searchButton: {
    flex: 1,
    backgroundColor: '#a15b3e',
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonDisabled: {
    backgroundColor: '#c4957e',
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  apiErrorText: {
    color: '#c62828',
    fontSize: 13,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  apiResultsBanner: {
    backgroundColor: '#fff3e0',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  apiResultsText: {
    fontSize: 12,
    color: '#e65100',
    fontWeight: '600',
  },
  clearIngredientsButton: {
    backgroundColor: '#fff3e0',
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearIngredientsText: {
    fontSize: 14,
    color: '#e65100',
    fontWeight: '600',
  },
  filterToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    marginBottom: 6,
    backgroundColor: '#eee',
    borderRadius: 8,
    gap: 6,
  },
  filterToggleText: {
    fontSize: 13,
    color: '#a15b3e',
    fontWeight: '600',
  },
  filterToggleBadge: {
    backgroundColor: '#a15b3e',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  filterToggleBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  filterRow: {
    marginBottom: 15,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    backgroundColor: '#e0e0e0',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  chipActive: {
    backgroundColor: '#a15b3e',
  },
  chipText: {
    fontSize: 14,
    color: '#555',
  },
  chipTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#ff6b6b',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  clearText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#777',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#ff6b6b',
    marginBottom: 15,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#a15b3e',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#777',
    marginBottom: 15,
  },
});
