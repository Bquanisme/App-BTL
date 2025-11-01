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
import api, { formatImageUrl } from '../../api/api';
import { Button } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { postCheckTour } from '../../redux/sliceExample';
import Toast from 'react-native-toast-message';
import FastImage from 'react-native-fast-image';

export default function TourDetail() {
  const route = useRoute();
  const { id } = route.params; // Lấy id từ navigate
  const [loading, setLoading] = useState(true);
  const [tour, setTour] = useState(null);

  const dispatch = useDispatch();
  const { user } = useSelector(state => state.example);

  console.log(id, user.id)

  const handleSubmitCheck = async () => {
  Alert.alert(
    'Xác nhận đặt hàng',
    'Bạn có chắc muốn đặt hàng?',
    [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Đặt hàng',
        style: 'default',
        onPress: async () => {
          try {
            await dispatch(
              postCheckTour({
                id_room: id,
                id_user: user?.id,
              }),
            );

            Toast.show({
              type: 'success',
              text1: 'Đặt hàng thành công 🎉',
              text2: 'Cảm ơn bạn đã đặt tour! Tour đã được chuyển vào giỏ hàng',
              position: 'top',
            });

            // navigation.navigate('Profile');
          } catch (err) {
            Toast.show({
              type: 'error',
              text1: 'Lỗi đặt hàng ❌',
              text2: 'Vui lòng thử lại sau.',
              position: 'top',
            });
          }
        },
      },
    ],
    { cancelable: true },
  );
};

  useEffect(() => {
    const fetchTourDetail = async () => {
      try {
        const res = await api.get(`room/detail/${id}`);
        setTour(res.data.data);
      } catch (err) {
        console.log('Error fetching tour detail:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTourDetail();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF5733" />
      </View>
    );
  }

  if (!tour) {
    return (
      <View style={styles.center}>
        <Text>Không tìm thấy thông tin tour.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* <Image source={formatImageUrl(tour?.logo)} style={styles.image} /> */}
      <FastImage
        style={styles.image}
        source={{
          uri: formatImageUrl(tour?.logo),
          priority: FastImage.priority.high,
          cache: FastImage.cacheControl.immutable,
        }}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{tour?.name}</Text>
        <Text style={styles.price}>Giá: {tour?.cost.toLocaleString()} VND</Text>
        <Text style={styles.description}>{tour?.description}</Text>
        <Text style={styles.description2}>{tour?.categories?.description}</Text>
        <View style={styles.chipRow}>
          <Button
            mode="contained"
            onPress={handleSubmitCheck}
            style={styles.chipBtn}
          >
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
    fontSize: 16,
    color: '#FF5733',
    marginBottom: 12,
    fontWeight: 600,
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
