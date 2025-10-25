import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  Alert,
  // Image,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import api, { formatImageUrl } from '../../api/api';
import { Button } from 'react-native-paper';
import { useDispatch } from 'react-redux';

export default function TourDetail() {
  const route = useRoute();
  const { id } = route.params; // Lấy id từ navigate
  const [loading, setLoading] = useState(true);
  const [room, setRoom] = useState(null);

  const dispatch = useDispatch();

  //   console.log(id);

  useEffect(() => {
    const fetchRoomDetail = async () => {
      try {
        const res = await api.get(`room/detail/${id}`);
        setRoom(res.data.data);
      } catch (err) {
        console.log('Error fetching tour detail:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRoomDetail();
  }, [id]);

    const handleSubmitCheck = () => {
      Alert.alert('Xác nhận đặt hàng', 'Bạn có chắc muốn đặt hàng?', [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Đăng xuất',
          style: 'destructive',
          onPress: async () => {
            // await dispatch(logout());
            // navigation.reset({
            //   index: 0,
            //   routes: [{ name: 'Profile' }],
            // });
          },
        },
      ]);
    };

  //   console.log(room);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF5733" />
      </View>
    );
  }

  if (!room) {
    return (
      <View style={styles.center}>
        <Text>Không tìm thấy thông tin room.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* <Image source={formatImageUrl(room?.logo)} style={styles.image} /> */}
      <FastImage
        style={styles.image}
        source={{
          uri: formatImageUrl(room?.logo) ,
          priority: FastImage.priority.high,  
          cache: FastImage.cacheControl.immutable,
        }}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{room?.name}</Text>
        <Text style={styles.price}>Giá: {room?.cost.toLocaleString()} VND</Text>
        <Text style={styles.description}>{room?.description}</Text>
        <Text style={styles.description2}>{room?.categories?.description}</Text>
        <View style={styles.chipRow}>
          <Button mode="contained" style={styles.chipBtn}>
            Đặt hàng
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 16,
    mb: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#222',
  },
  price: {
    fontWeight: 600,
    fontSize: 16,
    color: '#FF5733',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#444',
  },
  description2: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 22,
    color: '#444',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipRow: {
    flexDirection: 'row',
    marginTop: 20,
    justifyContent: 'center',
  },
  chipBtn: {
    width: 300,
    backgroundColor: '#1976d2',
  },
});
