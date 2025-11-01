import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Platform } from 'react-native';

// - Giả lập Android: 10.0.2.2
// - Điện thoại thật: IP LAN máy tính (ipconfig)
const BASE_HOST =
  Platform.OS === 'android'
    ? (__DEV__ ? '192.168.1.7' : '10.0.2.2')
    : 'localhost';

const BASE_PORT = 8000;
export const BASE_URL = `http://${BASE_HOST}:${BASE_PORT}/api/`;

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Hàm chuẩn hóa URL ảnh
export const formatImageUrl = (url) => {
  if (!url || typeof url !== 'string') return null;

  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
      .replace('127.0.0.1', BASE_HOST)
      .replace('localhost', BASE_HOST);
  }

  return `http://${BASE_HOST}:${BASE_PORT}${url.startsWith('/') ? '' : '/'}${url}`;
};

// Gắn token Authorization nếu có
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    console.log('🔗 API URL:', config.baseURL + config.url);
    console.log('📦 Body:', config.data);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
