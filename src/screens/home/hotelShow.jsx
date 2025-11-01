import React, { useEffect } from 'react';
import {
  View,
  Image,
  StyleSheet,
  ScrollView,
  ImageBackground,
} from 'react-native';
import { Text, Card, Button, ActivityIndicator } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { hotelHomeData } from '../../redux/sliceExample';
import { formatImageUrl } from '../../api/api';
import BgImage from '../../assets/roomBanner.jpg';
import FastImage from 'react-native-fast-image';

const HotelShow = () => {
  const dispatch = useDispatch();
  const { hotelData, loading } = useSelector(state => state.example);

  useEffect(() => {
    dispatch(hotelHomeData());
  }, [dispatch]);

  return (
    <ImageBackground source={BgImage} style={styles.bgImage}>
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionHeader}>Khách sạn & Resorts</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {loading ? (
            <ActivityIndicator
              size="large"
              animating={true}
              color="#00ee30ff"
              style={styles.loading}
            />
          ) : hotelData.length === 0 ? (
            <Text style={styles.noData}>Không có dữ liệu</Text>
          ) : (
            hotelData.map(room => (
              <Card key={room?.id} style={styles.hotelCard}>
                {/* <Image
                  source={{ uri: formatImageUrl(room?.logo) }}
                  style={styles.hotelImg}
                  resizeMode="cover"
                /> */}
                <FastImage
                  source={{ uri: formatImageUrl(room?.logo) }}
                  style={styles.hotelImg}
                  resizeMode={FastImage.resizeMode.cover}
                />
                <Card.Content style={styles.roomName}>
                  <Text style={styles.hotelTitle}>{room?.name}</Text>

                  <Text style={styles.hotelRating}>
                    ⭐ 4.0 Rất tốt (1.27k đánh giá)
                  </Text>

                  <View style={styles.chipRow}>
                    <Button mode="contained" compact style={styles.chipBtn}>
                      Giá Tốt
                    </Button>
                    <Button mode="contained" compact style={styles.chipBtn}>
                      Gần Biển
                    </Button>
                    <Button mode="contained" compact style={styles.chipBtn}>
                      Luxury
                    </Button>
                  </View>

                  {/* Giá */}
                  <View style={styles.priceRow}>
                    <Text style={styles.hotelPrice}>
                      {room?.cost?.toLocaleString('vi-VN')} đ
                    </Text>
                    <Text style={styles.hotelNote}>
                      * Chấp nhận khách sau 24h
                    </Text>
                  </View>
                </Card.Content>
              </Card>
            ))
          )}
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bgImage: {
    width: '100%',
    paddingVertical: 20,
  },
  sectionContainer: {
    paddingHorizontal: 16,
    marginBottom: 30,
  },
  sectionHeader: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 16,
    textAlign: 'center',
  },
  hotelCard: {
    width: 280,
    marginRight: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 4,
  },
  hotelImg: {
    height: 160,
  },
  hotelTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#343434',
    marginBottom: 6,
  },
  hotelRating: {
    fontSize: 13,
    color: '#e53935',
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  chipBtn: {
    borderRadius: 20,
    marginRight: 6,
    marginBottom: 6,
    backgroundColor: '#1976d2',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 8,
  },
  hotelPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e53935',
  },
  hotelNote: {
    fontSize: 12,
    color: '#555',
  },
  loading: {
    marginTop: 30,
    display: 'flex',
    justifyContent: 'center'
  },
  roomName: {
    padding: 12,
  },
});

export default HotelShow;
