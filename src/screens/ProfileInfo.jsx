import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDetailUser, logout } from '../redux/sliceExample';
import { useNavigation } from '@react-navigation/native';
import { formatImageUrl } from '../api/api';
import logo from '../assets/avatarLogo.jpeg';
// import { Avatar } from 'react-native-paper';
import FastImage from 'react-native-fast-image';

export default function ProfileInfo() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { user, detailUser } = useSelector(state => state.example);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchDetailUser(user.id));
    }
  }, [dispatch, user?.id]);

  // console.log(detailUser);

  const handleLogout = () => {
    Alert.alert('Xác nhận đăng xuất', 'Bạn có chắc muốn đăng xuất?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Đăng xuất',
        style: 'destructive',
        onPress: async () => {
          await dispatch(logout());
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
          Toast.show({
            type: 'success',
            text1: 'Đăng xuất thành công 🎉',
            text2: 'Bạn đã đăng xuất!',
            position: 'top',
          });
        },
      },
    ]);
  };

  if (!user) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Không có thông tin người dùng</Text>
      </View>
    );
  }

  const avatarUri = formatImageUrl(detailUser?.avatar);
  console.log('Avatar URI:', avatarUri);

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{
          uri: 'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1350&q=80',
        }}
        style={styles.coverPhoto}
      />

      {/* Avatar + Thông tin */}
      <View style={styles.profileHeader}>
        {/* <Avatar.Image
          size={120}
          source={avatarUri ? { uri: avatarUri } : logo}
          style={styles.avatar}
        /> */}
        <FastImage
          style={styles.avatar}
          source={
            avatarUri
              ? { uri: avatarUri, priority: FastImage.priority.high }
              : logo
          }
          resizeMode={FastImage.resizeMode.cover}
        />

        <Text style={styles.name}>{detailUser?.display_name}</Text>
        <Text style={styles.email}>{detailUser?.email}</Text>
        {detailUser?.phone_number && (
          <Text style={styles.phone}>📞 {detailUser?.phone_number}</Text>
        )}
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[styles.button, styles.opacity]}
          onPress={() => navigation.navigate('EditProfile')}
        >
          <Icon name="create-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Chỉnh sửa trang cá nhân</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.opacity3]}
          onPress={() => navigation.navigate('ChangePassword')}
        >
          <Icon name="create-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Thay đổi mật khẩu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.opacity2]}
          onPress={handleLogout}
        >
          <Icon name="log-out-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Đăng xuất</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.sectionTitle}>Giới thiệu</Text>
        <Text style={styles.infoText}>
          {user?.bio || 'Chưa có mô tả cá nhân'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  coverPhoto: { width: '100%', height: 200, backgroundColor: '#ccc' },
  profileHeader: { alignItems: 'center', marginTop: -60 },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#fff',
    backgroundColor: '#eee',
  },
  name: { fontSize: 22, fontWeight: '700', marginTop: 10 },
  email: { color: 'gray', fontSize: 15 },
  phone: { fontSize: 15, marginTop: 5, color: '#333' },
  actionRow: {
    flexDirection: 'column',
    alignItems: 'center',
    marginVertical: 15,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginVertical: 5,
    width: '85%',
    justifyContent: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
  infoText: { fontSize: 15, color: '#555' },
  info: { color: 'gray', fontSize: 16 },
  opacity: {
    backgroundColor: '#1877F2',
  },
  opacity2: {
    backgroundColor: '#E53935',
  },
  opacity3: {
    backgroundColor: '#e5a735ff',
  },
});
