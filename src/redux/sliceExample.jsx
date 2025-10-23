import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const hotelHomeData = createAsyncThunk(
  'room/hotelHomeData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('room?page=1&perpage=3&search=room');
      return response.data.data.data;
    } catch (error) {
      console.log('API error:', error.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchData = createAsyncThunk(
  'room/fetchDetail',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('room?page=1&perpage=2&search=tour');
      return response.data.data.data;
    } catch (error) {
      console.log('API error:', error.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchAllRoom = createAsyncThunk(
  'room/fetchALlRoom',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('room?type%5B%5D=room');
      return response.data.data.data;
    } catch (error) {
      console.log('API error:', error.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchAllTour = createAsyncThunk(
  'room/fetchALlTour',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('room?type%5B%5D=tour');
      return response.data.data.data;
    } catch (error) {
      console.log('API error:', error.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const postCheckTour = createAsyncThunk(
  'order/postCheckTour',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post('order/booking-tour', payload);
      return response.data.data;
    } catch (error) {
      console.log('API error:', error.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchDetailUser = createAsyncThunk(
  'show/fetchDetailUser',
  async (id, { rejectWithValue }) => {
    try {
      const url = `user/show/${id}`;
      console.log('🔍 Fetching detail user from:', url);

      const response = await api.get(url);
      console.log(' API response:', response.data);

      return response.data.data;
    } catch (error) {
      console.log(' API error:', error.message);
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const login = createAsyncThunk(
  'auth/login',
  async (credentials, thunkAPI) => {
    try {
      const res = await api.post('auth/login', credentials);
      const user = res.data?.data?.user;
      const token = res.data?.data?.token || null;

      if (!user || !token) {
        throw new Error('Invalid login response');
      }

      await AsyncStorage.setItem('user-data', JSON.stringify(user));
      await AsyncStorage.setItem('token', token);

      return { user, token };
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || 'Login failed',
      );
    }
  },
);

const exampleSlice = createSlice({
  name: 'example',
  initialState: {
    data: [],
    hotelData: [],
    allRoomData: [],
    allTourData: [],
    detailUser: [],
    checkTour: [],
    user: null,
    token: null,
    status: 'idle',
    loading: false,
    error: null,
  },
  reducers: {
    logout: state => {
      state.token = null;
      state.user = null;
      AsyncStorage.removeItem('token');
      AsyncStorage.removeItem('user-data');
    },

    // thêm action này để load lại user/token từ AsyncStorage
    setAuthFromStorage: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
  },
  extraReducers: builder => {
    builder
      // fetchData
      .addCase(fetchData.pending, state => {
        state.loading = true;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchData.rejected, state => {
        state.loading = false;
      })

      // hotelHomeData
      .addCase(hotelHomeData.pending, state => {
        state.loading = true;
      })
      .addCase(hotelHomeData.fulfilled, (state, action) => {
        state.loading = false;
        state.hotelData = action.payload;
      })
      .addCase(hotelHomeData.rejected, state => {
        state.loading = false;
      })

      // AllRoom
      .addCase(fetchAllRoom.pending, state => {
        state.loading = true;
      })
      .addCase(fetchAllRoom.fulfilled, (state, action) => {
        state.loading = false;
        state.allRoomData = action.payload;
      })
      .addCase(fetchAllRoom.rejected, state => {
        state.loading = false;
      })

      // AllTour
      .addCase(fetchAllTour.pending, state => {
        state.loading = true;
      })
      .addCase(fetchAllTour.fulfilled, (state, action) => {
        state.loading = false;
        state.allTourData = action.payload;
      })
      .addCase(fetchAllTour.rejected, state => {
        state.loading = false;
      })

      // Check Tour
      .addCase(postCheckTour.pending, state => {
        state.loading = true;
      })
      .addCase(postCheckTour.fulfilled, (state, action) => {
        state.loading = false;
        state.checkTour = action.payload;
      })
      .addCase(postCheckTour.rejected, state => {
        state.loading = false;
      })

      // DetailUser
      .addCase(fetchDetailUser.pending, state => {
        state.loading = true;
      })
      .addCase(fetchDetailUser.fulfilled, (state, action) => {
        state.loading = false;
        state.detailUser = action.payload;
      })
      .addCase(fetchDetailUser.rejected, state => {
        state.loading = false;
      })

      // login
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.status === 'success';
      })
      .addCase(login.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

// ✅ Export thêm hotelHomeData ở cuối file
export const { logout, setAuthFromStorage } = exampleSlice.actions;
export default exampleSlice.reducer;
