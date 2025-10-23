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

export default function ProfileScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const auth = useSelector(state => state.example);

  const handleSubmit = () => {
    dispatch(login({ email, password, device_token: 'xxx111xxx' }));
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
        disabled={auth.status === 'loading'}
      >
        {auth.status === 'loading' ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnText}>Đăng nhập</Text>
        )}
      </TouchableOpacity>

      {auth.status === 'success' && <Text style={styles.error}>Đăng nhập thành công!! Chào mừng bạn</Text>}
      {auth.error && <Text style={styles.error}>{auth.error}</Text>}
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
});
