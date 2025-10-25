import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Platform } from 'react-native';

// ⚙️ Thay IP host cho phù hợp:
// - Android Emulator: 10.0.2.2
// - Real Device: IP thật của máy host trong mạng LAN
const BASE_HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const BASE_PORT = 8000;
export const BASE_URL = `http://${BASE_HOST}:${BASE_PORT}/api/`;

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10s để tránh timeout sớm
});

// Chuẩn hóa URL ảnh
export const formatImageUrl = url => {
  if (!url || typeof url !== 'string') return null;

  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url.replace('127.0.0.1', BASE_HOST).replace('localhost', BASE_HOST);
  }

  return `http://${BASE_HOST}:${BASE_PORT}${
    url.startsWith('/') ? '' : '/'
  }${url}`;
};

// Thêm token nếu đã login
api.interceptors.request.use(
  async config => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error),
);

export default api;
