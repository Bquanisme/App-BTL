import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/Ionicons';
import { postEditPasswordUser } from '../redux/sliceExample';

const ChangePasswordScreen = () => {
  const dispatch = useDispatch();
  const id = useSelector(state => state.example.detailUser?.id);

  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [checkNewPassword, setCheckNewPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [showPassword3, setShowPassword3] = useState(false);

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!password.trim()) newErrors.password = 'Vui lòng nhập mật khẩu hiện tại';
    if (!newPassword.trim()) newErrors.newPassword = 'Mật khẩu mới không được để trống';
    if (checkNewPassword !== newPassword)
      newErrors.checkNewPassword = 'Xác nhận mật khẩu không trùng khớp';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChangePassword = async () => {
    if (!validate()) return;

    try {
      await dispatch(
        postEditPasswordUser({
          id,
          password,
          newPassword,
        }),
      ).unwrap();

      Toast.show({
        type: 'success',
        text1: 'Đổi mật khẩu thành công 🎉',
        position: 'top',
      });

      setPassword('');
      setNewPassword('');
      setCheckNewPassword('');
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Đổi mật khẩu thất bại 😢',
        text2: error || 'Vui lòng thử lại sau',
        position: 'top',
      });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Đổi mật khẩu</Text>
      <Text style={styles.subtitle}>Quản lý bảo mật tài khoản của bạn</Text>

      {/* Mật khẩu hiện tại */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Mật khẩu hiện tại<Text style={styles.required}>*</Text></Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Nhập mật khẩu hiện tại"
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword(prev => !prev)}>
            <Icon name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={22} color="gray" />
          </TouchableOpacity>
        </View>
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}
      </View>

      {/* Mật khẩu mới */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Mật khẩu mới<Text style={styles.required}>*</Text></Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="Nhập mật khẩu mới"
            secureTextEntry={!showPassword2}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword2(prev => !prev)}>
            <Icon name={showPassword2 ? 'eye-outline' : 'eye-off-outline'} size={22} color="gray" />
          </TouchableOpacity>
        </View>
        {errors.newPassword && <Text style={styles.error}>{errors.newPassword}</Text>}
      </View>

      {/* Xác nhận mật khẩu mới */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Xác nhận mật khẩu mới<Text style={styles.required}>*</Text></Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            value={checkNewPassword}
            onChangeText={setCheckNewPassword}
            placeholder="Xác nhận mật khẩu mới"
            secureTextEntry={!showPassword3}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword3(prev => !prev)}>
            <Icon name={showPassword3 ? 'eye-outline' : 'eye-off-outline'} size={22} color="gray" />
          </TouchableOpacity>
        </View>
        {errors.checkNewPassword && (
          <Text style={styles.error}>{errors.checkNewPassword}</Text>
        )}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleChangePassword}>
        <Text style={styles.buttonText}>Cập nhật mật khẩu</Text>
      </TouchableOpacity>

      <Toast />
    </ScrollView>
  );
};

export default ChangePasswordScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 22,
  },
  label: {
    fontSize: 15,
    marginBottom: 8,
    color: '#333',
  },
  required: {
    color: 'red',
  },
  inputWrapper: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 15,
    backgroundColor: '#FFF',
  },
  eyeButton: {
    position: 'absolute',
    right: 12,
    top: '25%',
  },
  error: {
    color: 'red',
    marginTop: 5,
    fontSize: 13,
  },
  button: {
    backgroundColor: '#e60023',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
