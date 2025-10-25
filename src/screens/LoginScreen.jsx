import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/sliceExample';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

export default function ProfileScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const { status } = useSelector(state => state.example);
  const navigation = useNavigation();

  const handleSubmit = async () => {
    try {
      await dispatch(
        login({ email, password, device_token: 'xxx111xxx' }),
      ).unwrap();

      Toast.show({
        type: 'success',
        text1: 'Đăng nhập thành công 🎉',
        text2: 'Chào mừng bạn đã đến với ứng dụng của chúng tôi!',
        position: 'top',
      });
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Đăng nhập thất bại!',
        text2: err || 'Sai tài khoản hoặc mật khẩu.',
        position: 'top',
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng nhập</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Mật khẩu"
        secureTextEntry={!showPassword}
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
      <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
        <Text style={styles.togglePass}>
          {showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btn}
        onPress={handleSubmit}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnText}>Đăng nhập</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.title2}>
          Chưa có tài khoản? <Text style={styles.register}>Đăng ký</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: 'lightgray',
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 10,
  },
  togglePass: {
    color: 'blue',
    marginBottom: 20,
    textAlign: 'right',
  },
  btn: {
    height: 45,
    backgroundColor: 'red',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  error: {
    marginTop: 10,
    color: 'red',
    textAlign: 'center',
    fontWeight: 600,
  },
  success: {
    marginTop: 10,
    color: 'green',
    fontWeight: 600,
    textAlign: 'center',
  },
  title2: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 20,
    marginTop: 20,
    paddingLeft: 3,
  },
  register: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
});
