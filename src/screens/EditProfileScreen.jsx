import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import { launchImageLibrary } from 'react-native-image-picker';
import { fetchDetailUser, postEditUser } from '../redux/sliceExample';
import { formatImageUrl } from '../api/api';
import dog from '../assets/avatarLogo.jpeg';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FastImage from 'react-native-fast-image';

const EditProfileScreen = () => {
  const dispatch = useDispatch();
  const userDetail = useSelector((state) => state.example.detailUser);
  const id = userDetail?.id;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    imageFile: null,
  });

  useEffect(() => {
    if (userDetail) {
      setForm({
        name: userDetail.display_name || '',
        email: userDetail.email || '',
        phone: userDetail.phone_number || '',
        address: userDetail.detail_address || '',
        imageFile: null,
        image_delete: false,
      });
    }
  }, [userDetail]);

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleImagePick = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.8,
    });

    if (result.didCancel) return;
    if (result.errorMessage) {
      Toast.show({ type: 'error', text1: 'Lỗi khi chọn ảnh!' });
      return;
    }

    if (result.assets && result.assets.length > 0) {
      const selected = result.assets[0];
      handleChange('imageFile', selected);
    }
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Vui lòng nhập đầy đủ thông tin!',
      });
      return;
    }

    try {
      await dispatch(
        postEditUser({
          id,
          data: {
            display_name: form.name,
            phone_number: form.phone,
            detail_address: form.address,
            image_data: form.imageFile,
            image_delete: !!form.imageFile,
          },
        })
      ).unwrap();

      dispatch(fetchDetailUser(id));
      Toast.show({
        type: 'success',
        text1: 'Cập nhật thành công!',
        position: 'top',
      });
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Có lỗi xảy ra khi cập nhật!',
      });
    }
  };

  const previewImage = () => {
    if (form.imageFile?.uri) return { uri: formatImageUrl(form.imageFile.uri) };
    if (userDetail?.avatar) return { uri: formatImageUrl(userDetail.avatar) };
    return dog;
  };

  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>
        <Ionicons name="person-circle-outline" size={30} color="#fff" />
        <Text style={styles.headerTitle}>Chỉnh sửa tài khoản</Text>
      </View>

      {/* Avatar */}
      <View style={styles.avatarContainer}>
        {/* <Image source={previewImage()} style={styles.avatar} /> */}
        <FastImage
            style={styles.avatar}
            source={previewImage()}
            resizeMode={FastImage.resizeMode.cover}
        />
        <TouchableOpacity style={styles.avatarBtn} onPress={handleImagePick}>
          <Ionicons name="camera-outline" size={18} color="#fff" />
          <Text style={styles.avatarBtnText}>Đổi ảnh</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <View style={styles.inputBox}>
          <Ionicons name="person-outline" size={18} color="#999" style={styles.icon} />
          <TextInput
            placeholder="Họ và tên"
            style={styles.input}
            value={form.name}
            onChangeText={(val) => handleChange('name', val)}
          />
        </View>

        <View style={styles.inputBox}>
          <Ionicons name="mail-outline" size={18} color="#999" style={styles.icon} />
          <TextInput
            placeholder="Email"
            style={[styles.input, { backgroundColor: '#f3f3f3' }]}
            editable={false}
            value={form.email}
          />
        </View>

        <View style={styles.inputBox}>
          <Ionicons name="call-outline" size={18} color="#999" style={styles.icon} />
          <TextInput
            placeholder="Số điện thoại"
            style={styles.input}
            keyboardType="number-pad"
            value={form.phone}
            onChangeText={(val) => handleChange('phone', val)}
          />
        </View>

        <View style={styles.inputBox}>
          <Ionicons name="location-outline" size={18} color="#999" style={styles.icon} />
          <TextInput
            placeholder="Địa chỉ"
            style={styles.input}
            value={form.address}
            onChangeText={(val) => handleChange('address', val)}
          />
        </View>
      </View>

      {/* Save */}
      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Ionicons name="save-outline" size={20} color="#fff" />
        <Text style={styles.saveText}>Lưu thay đổi</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f7' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1976D2',
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 8 },
  avatarContainer: { alignItems: 'center', marginTop: 25 },
  avatar: { width: 110, height: 110, borderRadius: 55, borderWidth: 3, borderColor: '#1976D2' },
  avatarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1976D2',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 10,
  },
  avatarBtnText: { color: '#fff', marginLeft: 5 },
  form: { padding: 20 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 10,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  icon: { marginRight: 5 },
  input: {
    flex: 1,
    height: 44,
    fontSize: 15,
    color: '#333',
  },
  saveBtn: {
    backgroundColor: '#1976D2',
    marginHorizontal: 20,
    marginBottom: 40,
    borderRadius: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginLeft: 5 },
});

export default EditProfileScreen;
