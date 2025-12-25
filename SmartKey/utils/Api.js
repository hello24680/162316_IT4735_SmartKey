import axios from "axios";
import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Load API URL from .env file
// For iOS/Android: Use actual IP address
// For Web: Can use localhost since it runs on same machine
const getApiUrl = () => {
  const configUrl = Constants.expoConfig?.extra?.apiUrl;
  
  // If running on web, prefer localhost
  if (Platform.OS === 'web') {
    return "http://localhost:2701/api/v1/";
  }
  
  // For mobile, use IP address
  return configUrl || "http://172.18.29.86:2701/api/v1/";
};

const API_URL = getApiUrl();

export const post = async (url, data) => {
  return axios.post(API_URL + url, data);
};

export const get = async (url) => {
  return axios.get(API_URL + url);
};

export const deleteMethod = async (url) => {
  return axios.delete(API_URL + url);
}
