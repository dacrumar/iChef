import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Linking,
} from 'react-native';
import {searchRecipeVideo} from '../services/youtubeService';

const RecipeDetail = ({recipe, onBack}) => {
  const [video, setVideo] = useState(null);
  const [loadingVideo, setLoadingVideo] = useState(true);

  useEffect(() => {
    const fetchVideo = async () => {
      setLoadingVideo(true);
      const result = await searchRecipeVideo(recipe.title);
      setVideo(result);
      setLoadingVideo(false);
    };
    fetchVideo();
  }, [recipe.title]);

  const handlePressVideo = () => {
    if (video?.url) {
      Linking.openURL(video.url);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
        accessibilityLabel="Go back to recipe list">
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <ScrollView
        style={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.badgeRow}>
          <View style={[styles.badge, {backgroundColor: '#a15b3e'}]}>
            <Text style={styles.badgeText}>{recipe.cuisine}</Text>
          </View>
          {recipe.isVegetarian && (
            <View style={[styles.badge, {backgroundColor: '#4caf50'}]}>
              <Text style={styles.badgeText}>Vegetarian</Text>
            </View>
          )}
          {recipe.isVegan && (
            <View style={[styles.badge, {backgroundColor: '#2196f3'}]}>
              <Text style={styles.badgeText}>Vegan</Text>
            </View>
          )}
        </View>

        <Text style={styles.title}>{recipe.title}</Text>

        <View style={styles.timeRow}>
          <View style={styles.timeBox}>
            <Text style={styles.timeLabel}>Prep Time</Text>
            <Text style={styles.timeValue}>{recipe.prepTimeMinutes} min</Text>
          </View>
          <View style={styles.timeBox}>
            <Text style={styles.timeLabel}>Cook Time</Text>
            <Text style={styles.timeValue}>{recipe.cookTimeMinutes} min</Text>
          </View>
          <View style={styles.timeBox}>
            <Text style={styles.timeLabel}>Total Time</Text>
            <Text style={styles.timeValue}>
              {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Video Tutorial</Text>
          {loadingVideo ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#a15b3e" />
              <Text style={styles.loadingText}>Finding video...</Text>
            </View>
          ) : video ? (
            <TouchableOpacity
              style={styles.videoContainer}
              onPress={handlePressVideo}
              activeOpacity={0.7}>
              <Image
                source={{uri: video.thumbnail}}
                style={styles.videoThumbnail}
                resizeMode="cover"
              />
              <View style={styles.videoOverlay}>
                <Text style={styles.watchIcon}>▶</Text>
              </View>
              <Text style={styles.videoTitle}>{video.title}</Text>
              <Text style={styles.watchText}>Tap to watch video</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.noVideoContainer}>
              <Text style={styles.noVideoText}>No video found</Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredients</Text>
          {recipe.ingredients.map((ingredient, index) => (
            <View key={index} style={styles.ingredientItem}>
              <View style={styles.bullet} />
              <Text style={styles.ingredientText}>{ingredient.trim()}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instructions</Text>
          <Text style={styles.instructionsText}>{recipe.instructions}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  backButton: {
    padding: 15,
  },
  backText: {
    fontSize: 16,
    color: '#a15b3e',
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  badge: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 15,
    marginRight: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  timeBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  timeLabel: {
    fontSize: 12,
    color: '#777',
    marginBottom: 5,
  },
  timeValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#a15b3e',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#a15b3e',
    marginRight: 12,
  },
  ingredientText: {
    fontSize: 16,
    color: '#555',
    flex: 1,
  },
  instructionsText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  loadingText: {
    color: '#a15b3e',
    fontSize: 14,
    marginLeft: 10,
  },
  videoContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  videoThumbnail: {
    width: '100%',
    height: 200,
  },
  videoOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -20}, {translateY: -20}],
    width: 40,
    height: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  watchIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  videoTitle: {
    padding: 15,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  watchText: {
    paddingHorizontal: 15,
    paddingBottom: 15,
    color: '#a15b3e',
    fontSize: 14,
  },
  noVideoContainer: {
    backgroundColor: '#fff',
    paddingVertical: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  noVideoText: {
    color: '#999',
    fontSize: 14,
  },
});

export default RecipeDetail;
