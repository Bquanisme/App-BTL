import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

// ⚙️ Dùng 10.0.2.2 để map tới localhost của máy host (Android emulator)
export const BASE_HOST = '10.0.2.2';
export const BASE_PORT = 8000;
export const BASE_URL = `http://${BASE_HOST}:8000/api/`;

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
});

// ✅ Chuẩn hoá URL ảnh, luôn trả về link hợp lệ
export const formatImageUrl = url => {
  if (!url || typeof url !== 'string') return null;

  // Nếu là link tuyệt đối
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url.replace('127.0.0.1', BASE_HOST).replace('localhost', BASE_HOST);
  }

  // Nếu là đường dẫn tương đối (uploads/abc.jpg)
  return `http://${BASE_HOST}:${BASE_PORT}${
    url.startsWith('/') ? '' : '/'
  }${url}`;
};

api.interceptors.request.use(
  async config => {
    const token = await AsyncStorage.getItem('token'); // lấy token đã lưu sau login
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

export default api;
