import React, { useEffect } from 'react';
import { View, Image, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, ActivityIndicator } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllRoom } from '../../redux/sliceExample';
import { formatImageUrl } from '../../api/api';
import RoomIcon from '../../assets/room15.jpg';
import { useNavigation } from '@react-navigation/native';
import FastImage from 'react-native-fast-image';

export default function HotelScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const { allRoomData, loading, user } = useSelector(state => state.example);

  useEffect(() => {
    dispatch(fetchAllRoom());
  }, [dispatch]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.bannerWrapper}>
        <Image source={RoomIcon} style={styles.bannerImage} />
        {/* <FastImage
          style={styles.bannerImage}
          source={{RoomIcon}}
          resizeMode={FastImage.resizeMode.cover}
        /> */}
        <Text style={styles.bannerText}>
          Chào mừng đến với room, {user?.display_name || 'Khách'}
        </Text>
      </View>

      {/* Tiêu đề */}
      <Text style={styles.sectionTitle}>Danh sách phòng khách sạn</Text>

      {/* Loading */}
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#6200ee"
          style={styles.loading}
        />
      ) : allRoomData.length === 0 ? (
        <Text style={styles.noData}>Không có phòng nào được tìm thấy</Text>
      ) : (
        allRoomData.map(room => (
          <Card
            key={room.id}
            style={styles.card}
            onPress={() => navigation.navigate('RoomDetail', { id: room.id })}
          >
            <View style={styles.cardRow}>
              {/* <Image source={formatImageUrl(room?.logo)} style={styles.roomImage} /> */}
              <FastImage
                style={styles.roomImage}
                source={{
                  uri: formatImageUrl(room?.logo),
                  priority: FastImage.priority.high,
                  cache: FastImage.cacheControl.immutable,
                }}
                resizeMode={FastImage.resizeMode.cover}
              />

              {/* Nội dung */}
              <View style={styles.cardContent}>
                <Text style={styles.roomName}>{room?.name}</Text>
                <Text style={styles.roomDesc} numberOfLines={3}>
                  {room.description || 'Không có mô tả'}
                </Text>

                <View style={styles.infoRow}>
                  <Text style={styles.infoText}>
                    👥 {room?.categories?.number || 2} người
                  </Text>
                  <Text style={styles.infoText}>
                    💵 {room.cost?.toLocaleString() || '0'} VND
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  bannerWrapper: {
    position: 'relative',
  },
  bannerImage: {
    width: '100%',
    height: 200,
  },
  bannerText: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  noData: {
    textAlign: 'center',
    color: 'gray',
    fontSize: 16,
    marginTop: 30,
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardRow: {
    flexDirection: 'row',
    padding: 12,
  },
  roomImage: {
    width: 100,
    height: 120,
    borderRadius: 10,
  },
  cardContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  roomName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  roomDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  infoRow: {
    flexDirection: 'row',
    marginTop: 8,
    justifyContent: 'space-between',
  },
  infoText: {
    fontSize: 13,
    color: '#555',
  },
  cardFooter: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    alignItems: 'flex-end',
  },
  bookButton: {
    borderRadius: 8,
    borderColor: '#e53935',
    borderWidth: 1,
  },
  loading: {
    margin: 40,
  },
});
