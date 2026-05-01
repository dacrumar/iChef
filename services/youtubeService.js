import axios from 'axios';
import {YOUTUBE_API_KEY} from '@env';

const api = axios.create({
  baseURL: 'https://www.googleapis.com/youtube/v3',
  params: {
    key: YOUTUBE_API_KEY,
    part: 'snippet',
    type: 'video',
    maxResults: 1,
  },
});

export const searchRecipeVideo = async recipeName => {
  try {
    const query = `${recipeName} recipe how to make`;
    const {data} = await api.get('/search', {
      params: {
        q: query,
        videoDuration: 'medium',
      },
    });

    if (!data.items || data.items.length === 0) {
      return null;
    }

    const videoId = data.items[0].id.videoId;
    return {
      id: videoId,
      title: data.items[0].snippet.title,
      thumbnail: data.items[0].snippet.thumbnails.medium.url,
      url: `https://www.youtube.com/watch?v=${videoId}`,
    };
  } catch (error) {
    console.error('Error searching YouTube video:', error);
    console.error('Status:', error.response?.status);
    console.error('Data:', JSON.stringify(error.response?.data, null, 2));
    return null;
  }
};