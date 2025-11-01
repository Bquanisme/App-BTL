import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import api from '../api/api'; 

const HelpScreen = () => {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔥 Lấy dữ liệu từ API
  useEffect(() => {
    const fetchContact = async () => {
      try {
        const res = await api.get('/setting/contact');
        setContact(res.data.data);
      } catch (error) {
        Alert.alert('Lỗi', 'Không thể tải thông tin hỗ trợ.');
      } finally {
        setLoading(false);
      }
    };
    fetchContact();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1877F2" />
        <Text style={{ color: '#555', marginTop: 10 }}>Đang tải thông tin...</Text>
      </View>
    );
  }

  if (!contact) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={{ color: '#999' }}>Không có thông tin hỗ trợ</Text>
      </View>
    );
  }

  const contactItems = [
    {
      icon: <MaterialIcons name="phone-in-talk" size={24} color="#1877F2" />,
      title: 'Hotline',
      subtitle: contact.phone_number || 'Chưa có',
    },
    {
      icon: <Ionicons name="mail-outline" size={24} color="#1877F2" />,
      title: 'Email',
      subtitle: contact.email || 'Chưa có',
    },
    {
      icon: <FontAwesome name="facebook-official" size={24} color="#1877F2" />,
      title: 'Facebook',
      subtitle: contact.facebook || 'Chưa có',
    },
    {
      icon: <Ionicons name="chatbubble-ellipses-outline" size={24} color="#1877F2" />,
      title: 'Zalo',
      subtitle: contact.zalo || 'Chưa có',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="help-circle-outline" size={60} color="#1877F2" />
        <Text style={styles.headerTitle}>Trợ giúp & Hỗ trợ</Text>
        <Text style={styles.headerSubtitle}>Liên hệ với chúng tôi khi cần hỗ trợ</Text>
      </View>

      <View style={styles.card}>
        {contactItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.item}
            onPress={item.onPress}
            activeOpacity={0.7}>
            <View style={styles.icon}>{item.icon}</View>
            <View style={styles.textBox}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.footer}>© 2025 2QuanApp Team - All rights reserved</Text>
    </ScrollView>
  );
};

export default HelpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#F5F6F8',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1877F2',
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  card: {
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
    paddingVertical: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e0e0e0',
  },
  icon: {
    marginRight: 14,
  },
  textBox: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    color: '#888',
    marginBottom: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
