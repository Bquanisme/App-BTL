import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/sliceExample';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';

const SettingItem = ({ icon, title, subtitle, onPress }) => (
  <TouchableOpacity style={styles.itemContainer} onPress={onPress}>
    <View style={styles.left}>
      <View style={styles.iconBox}>
        <Icon name={icon} size={22} color="#1877F2" />
      </View>
      <View style={styles.textBox}>
        <Text variant="titleMedium" style={styles.title}>
          {title}
        </Text>
        {subtitle && (
          <Text variant="bodySmall" style={styles.subtitle}>
            {subtitle}
          </Text>
        )}
      </View>
    </View>
    <Icon name="chevron-forward-outline" size={20} color="#888" />
  </TouchableOpacity>
);

const SettingsScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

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

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineSmall" style={styles.header}>
        Cài đặt
      </Text>

      <View style={styles.section}>
        <SettingItem
          icon="person-outline"
          title="Tài khoản"
          subtitle="Thông tin cá nhân, bảo mật"
          onPress={() => navigation.navigate('ProfileInfo')}
        />
        <SettingItem
          icon="notifications-outline"
          title="Thông báo"
          subtitle="Âm thanh, rung, ưu tiên"
          onPress={() => navigation.navigate('Notifications')}
        />
      </View>

      <View style={styles.section}>
        <SettingItem
          icon="help-circle-outline"
          title="Trợ giúp & Hỗ trợ"
          subtitle="Trung tâm trợ giúp, báo cáo sự cố"
          onPress={() => navigation.navigate('Help')}
        />
        <SettingItem
          icon="log-out-outline"
          title="Đăng xuất"
          subtitle="Thoát khỏi tài khoản"
          onPress={handleLogout}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f3f5',
  },
  header: {
    margin: 16,
    fontWeight: '700',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 1,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textBox: {
    flex: 1,
  },
  title: {
    fontWeight: '500',
  },
  subtitle: {
    color: '#777',
  },
});

export default SettingsScreen;
