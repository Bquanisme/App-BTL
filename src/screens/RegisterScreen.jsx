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
import { register } from '../redux/sliceExample';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import VerifyCheck from '../components/verifyCheck';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [display_name, setDisplay_name] = useState('');
  const [phone_number, setPhone_number] = useState('');
  const [detail_address, setDetail_address] = useState('');
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const auth = useSelector(state => state.example);
  const navigation = useNavigation();

  const showModal = () => setOpen(true);

  const handleSubmit = async () => {
    try {
      await dispatch(
        register({
          email,
          password,
          display_name,
          phone_number,
          detail_address,
        }),
      ).unwrap();

      Toast.show({
        type: 'success',
        text1: 'Đăng ký thành công 🎉',
        text2: 'Hãy nhập mã được gửi tới Email của bạn!',
        position: 'top',
      });

      showModal();
    } catch (err) {
      console.log('Register error:', err);
      Toast.show({
        type: 'error',
        text1: 'Đăng ký thất bại!',
        text2: err || 'Vui lòng thử lại.',
        position: 'top',
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng ký</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Tên"
        value={display_name}
        onChangeText={setDisplay_name}
        style={styles.input}
      />
      <TextInput
        placeholder="Số điện thoại"
        value={phone_number}
        onChangeText={setPhone_number}
        style={styles.input}
      />
      <TextInput
        placeholder="Địa chỉ"
        value={detail_address}
        onChangeText={setDetail_address}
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
          <Text style={styles.btnText}>Đăng ký</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.title2}>
          Đã có tài khoản? <Text style={styles.login}>Đăng nhập</Text>
        </Text>
      </TouchableOpacity>
      <VerifyCheck open={open} setOpen={setOpen} email={email} auth={auth} />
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
  login: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
});
