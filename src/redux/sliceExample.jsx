import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const hotelHomeData = createAsyncThunk(
  'room/hotelHomeData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('room?page=1&perpage=3&type%5B%5D=room');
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

export const postCheckRoom = createAsyncThunk(
  'order/postCheckRoom',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post('order/booking-room', payload);
      return response.data.data;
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

//danh sach dat don
export const getListOrder = createAsyncThunk('order/list-order', async (_, thunkAPI) => {
  try {
    const res = await api.get(`order/list-order`);
    return res.data.data.data
  } 
  catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data?.message || 'GET LIST data failed');
  }
});

//Huy order
export const BookingDelete = createAsyncThunk(
  'order/cancel',
  async ({ id }, thunkAPI) => {
    try {
      const res = await api.post(`order/cancel/${id}`, { id });
      return { id }; 
    } catch (err) {
      const message =
        err.response?.data?.message || 'Hủy đơn hàng thất bại';
      return thunkAPI.rejectWithValue(message);
    }
  }
);

//edit user
export const postEditUser = createAsyncThunk(
  "user/update",
  async ({ id, data }, thunkAPI) => {
    try {
      const formData = new FormData();

      Object.keys(data).forEach((key) => {
        const value = data[key];
        if (value !== null && value !== undefined) {
          if (key === "image_data" && (value.uri || value instanceof File)) {
            formData.append(key, {
              uri: value.uri,
              name: value.fileName || "avatar.jpg",
              type: value.type || "image/jpeg",
            });
          } else {
            formData.append(key, value);
          }
        }
      });

      const res = await api.post(`user/update/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return res.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Cập nhật thông tin người dùng thất bại!"
      );
    }
  }
);


//edit passworduser
export const postEditPasswordUser = createAsyncThunk(
  'user/updatePassword',
  async ({ id, password, newPassword }, thunkAPI) => {
    try {
      const res = await api.post(`user/updatePs/${id}`, {
        password,
        newPassword,
      });
      console.log('✅ Response:', res.data);
      return res.data;
    } catch (err) {
      console.log('❌ Error:', err.response?.data || err.message);
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || 'Cập nhật mật khẩu thất bại'
      );
    }
  }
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

export const register = createAsyncThunk(
  'register',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post('register', payload);

      if (!res.data || !res.data.data) {
        return rejectWithValue(
          res.data?.message || 'No data returned from server',
        );
      }

      const user = res.data.data;
      const token = res.data.data?.token || null;

      if (user) await AsyncStorage.setItem('user-data', JSON.stringify(user));
      if (token) await AsyncStorage.setItem('token', token);

      return { user, token };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Register failed');
    }
  },
);

export const verify = createAsyncThunk(
  'register/verify',
  async ({ email, code }, thunkAPI) => {
    try {
      const res = await api.post('register/verify-code', { email, code });
      return res.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || 'verify failed',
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
    checkRoom: [],
    listOrder: [],
    userEdit: [],
    userUpdatePassword: [],
    user: null,
    token: null,
    status: 'idle',
    loading: false,
    error: null,
    verifyCode: null,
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

      // Check Room
      .addCase(postCheckRoom.pending, state => {
        state.loading = true;
      })
      .addCase(postCheckRoom.fulfilled, (state, action) => {
        state.loading = false;
        state.checkRoom = action.payload;
      })
      .addCase(postCheckRoom.rejected, state => {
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

      //All Order
      .addCase(getListOrder.pending, state => {
        state.loading = true;
      })
      .addCase(getListOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.listOrder = action.payload;
      })
      .addCase(getListOrder.rejected, state => {
        state.loading = false;
      })

      //Delete Order
      .addCase(BookingDelete.pending, (state) => {
          state.status = 'loading'
      })
      .addCase(BookingDelete.fulfilled, (state, action) => {
          state.status = 'succeeded';
          state.listOrder = state.listOrder.filter(item => item.id !== action.payload.id);
          state.error = null;
      })
      .addCase(BookingDelete.rejected, (state, action) => {
          state.status = 'falled'
          state.error = action.payload;
      })

      //Edit user
      .addCase(postEditUser.pending, (state) => {
          state.status = 'loading'
      })
      .addCase(postEditUser.fulfilled, (state, action) => {
          state.status = 'succeeded';
          state.userEdit = action.payload;
          state.error = null;
      })
      .addCase(postEditUser.rejected, (state, action) => {
          state.status = 'falled'
          state.error = action.payload;
      })

      //Edit password
      .addCase(postEditPasswordUser.pending, (state) => {
          state.status = 'loading'
      })
      .addCase(postEditPasswordUser.fulfilled, (state, action) => {
          state.status = 'succeeded';
          state.userUpdatePassword = action.payload;
          state.error = null;
      })
      .addCase(postEditPasswordUser.rejected, (state, action) => {
          state.status = 'falled'
          state.error = action.payload;
      })

      // login
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.status === 'success';
      })
      .addCase(login.rejected, (state, action) => {
        state.error = action.payload;
      })

      .addCase(register.pending, state => {
        state.status = 'loading';
      })
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.status = 'succeeded';
        state.error = null;
      })

      .addCase(register.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'register failed';
      })

      .addCase(verify.pending, state => {
        state.status = 'loading';
      })
      .addCase(verify.fulfilled, (state, action) => {
        state.verifyCode = action.payload;
        state.status = 'succeeded';
      })

      .addCase(verify.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Verify failed';
      });
  },
});

// ✅ Export thêm hotelHomeData ở cuối file
export const { logout, setAuthFromStorage } = exampleSlice.actions;
export default exampleSlice.reducer;
