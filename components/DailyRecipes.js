import React from 'react';
import {View, Text, FlatList, StyleSheet, TouchableOpacity} from 'react-native';

const RecipeCard = ({recipe, onViewRecipe}) => (
  <TouchableOpacity
    style={styles.card}
    onPress={() => onViewRecipe(recipe)}
    activeOpacity={0.8}>
    <View style={styles.headerRow}>
      <Text style={styles.title}>{recipe.title}</Text>
      <Text style={styles.cuisine}>{recipe.cuisine}</Text>
    </View>

    <View style={styles.badgeRow}>
      {recipe.isVegetarian && (
        <View style={[styles.smallBadge, {backgroundColor: '#e8f5e9'}]}>
          <Text style={styles.smallBadgeText}>Vegetarian</Text>
        </View>
      )}
      {recipe.isVegan && (
        <View style={[styles.smallBadge, {backgroundColor: '#e3f2fd'}]}>
          <Text style={styles.smallBadgeText}>Vegan</Text>
        </View>
      )}
    </View>

    <View style={styles.statsRow}>
      <Text style={styles.stat}>Prep: {recipe.prepTimeMinutes} min</Text>
      <Text style={styles.dot}>•</Text>
      <Text style={styles.stat}>Cook: {recipe.cookTimeMinutes} min</Text>
    </View>

    <Text style={styles.label}>Ingredients:</Text>
    <Text style={styles.ingredients} numberOfLines={2}>
      {recipe.ingredients.join(', ')}
    </Text>

    <TouchableOpacity
      style={styles.button}
      onPress={() => onViewRecipe(recipe)}
      accessibilityLabel={`View recipe: ${recipe.title}`}>
      <Text style={styles.buttonText}>View Recipe</Text>
    </TouchableOpacity>
  </TouchableOpacity>
);

const DailyRecipes = ({recipes, onViewRecipe}) => (
  <FlatList
    data={recipes}
    keyExtractor={item => item.id.toString()}
    renderItem={({item}) => (
      <RecipeCard recipe={item} onViewRecipe={onViewRecipe} />
    )}
    style={styles.list}
    showsVerticalScrollIndicator={false}
    contentContainerStyle={styles.listContent}
    keyboardShouldPersistTaps="handled"
  />
);

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#a15b3e',
  },
  cuisine: {
    fontSize: 16,
    color: '#777',
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  smallBadge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
    marginRight: 6,
  },
  smallBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  stat: {
    fontSize: 14,
    marginRight: 8,
    color: '#555',
  },
  dot: {
    fontSize: 14,
    color: '#999',
  },
  label: {
    fontSize: 14,
    marginTop: 5,
    fontWeight: '600',
  },
  ingredients: {
    fontSize: 14,
    color: '#555',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#a15b3e',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DailyRecipes;
