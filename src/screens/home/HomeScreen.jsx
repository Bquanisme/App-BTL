import React, { useEffect } from 'react';
import { View, Image, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, ActivityIndicator } from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { fetchData } from '../../redux/sliceExample';
import Banner from '../../assets/Banner.jpg';
import { useNavigation } from '@react-navigation/native';
import { formatImageUrl } from '../../api/api';
import HotelShow from './hotelShow';
import Room from '../../assets/room15.jpg';
import Tour from '../../assets/tour-duth1.jpg';
import New from '../../assets/night2.jpg';
import { TouchableOpacity } from 'react-native';
import FastImage from 'react-native-fast-image';

export default function HomeScreen() {
  const dispatch = useDispatch();

  const { data, loading, user } = useSelector(state => state.example);

  useEffect(() => {
    dispatch(fetchData());
  }, [dispatch]);

  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      {/* Banner + text absolute */}
      <View style={styles.bannerWrapper}>
        {/* <Image source={Banner} style={styles.img} /> */}
        <FastImage
          style={styles.img}
          source={Banner}
          resizeMode={FastImage.resizeMode.cover}
        />
        <Text style={styles.bannerText}>
          Chào mừng: {user?.display_name || 'Khách'}
        </Text>
      </View>

      <View style={styles.containerBtn}>
        <View style={styles.btnGroup}>
          <TouchableOpacity
            style={styles.circleButton}
            onPress={() => navigation.navigate('Room')}
            activeOpacity={0.7}
          >
            {/* <Image source={Room} style={styles.icon} /> */}
            <FastImage
              style={styles.icon}
              source={Room}
              resizeMode={FastImage.resizeMode.cover}
            />
          </TouchableOpacity>
          <Text style={styles.btnLabel}>Khách sạn</Text>
        </View>

        <View style={styles.btnGroup}>
          <TouchableOpacity
            style={styles.circleButton2}
            onPress={() => navigation.navigate('Tour')}
            activeOpacity={0.7}
          >
            {/* <Image source={Tour} style={styles.icon} /> */}
            <FastImage
              style={styles.icon}
              source={Tour}
              resizeMode={FastImage.resizeMode.cover}
            />
          </TouchableOpacity>
          <Text style={styles.btnLabel}>Du lịch</Text>
        </View>
      </View>

      <View style={styles.padding}>
        <Text style={styles.header}>Danh sách tour nổi bật</Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            animating={true}
            color="#6200ee"
            style={styles.loading}
          />
        ) : data.length === 0 ? (
          <Text style={styles.noData}>Không có dữ liệu</Text>
        ) : (
          data.map(item => {
            const diffDays = item?.days || 2;

            return (
              <Card key={item.id} style={styles.tourCard}>
                {/* Content */}
                <View style={styles.row}>
                  <FastImage
                    style={styles.tourImg}
                    source={{ uri: formatImageUrl(item?.logo) }}
                    resizeMode={FastImage.resizeMode.cover}
                  />
                  {/* <Image
                    source={{ uri: formatImageUrl(item?.logo) }}
                    style={styles.tourImg}
                    resizeMode="cover"
                  /> */}

                  {/* Text Info */}
                  <View style={styles.tourContent}>
                    <Text style={styles.tourTitle}>{item.name}</Text>
                    <Text style={styles.tourDesc} numberOfLines={3}>
                      {item.description}
                    </Text>

                    <View style={styles.infoRow}>
                      <Text style={styles.infoText}>⏱ {diffDays} ngày</Text>
                      <Text style={styles.infoText}>👥 20 người</Text>
                      <Text style={styles.infoText}>
                        🚩 {item?.categories?.number || 0} địa điểm
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Footer */}
                <Card.Content style={styles.footer}>
                  <View style={styles.review}>
                    <Text style={styles.reviewText}>3,014 Review</Text>
                    <Text style={styles.priceText}>
                      {item.cost?.toLocaleString()} VND
                    </Text>
                    <Text style={styles.perPerson}>/ người</Text>
                  </View>
                  <Button
                    mode="contained-tonal"
                    style={styles.bookButton}
                    textColor="#6200ee"
                    onPress={() =>  navigation.navigate('TourDetail', { id: item?.id })}
                  >
                    Đặt ngay
                  </Button>
                </Card.Content>
              </Card>
            );
          })
        )}
      </View>

      <View style={styles.moreContainer}>
        <Button
          mode="contained"
          style={styles.moreButton}
          buttonColor="red"
          labelStyle={styles.moreLabel}
          onPress={() => navigation.navigate('Tour')}
        >
          Xem thêm
        </Button>
      </View>
      <HotelShow />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  bannerWrapper: {
    position: 'relative',
  },
  img: {
    width: '100%',
    height: 200,
  },
  bannerText: {
    position: 'absolute',
    top: 50,
    left: 20,
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
    marginBottom: 16,
  },
  noData: {
    marginTop: 30,
    fontSize: 16,
    color: 'gray',
    textAlign: 'center',
  },
  tourCard: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 4,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  row: {
    flexDirection: 'row',
    padding: 12,
  },
  tourImg: {
    width: 100,
    height: 130,
    borderRadius: 8,
  },
  tourContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  tourTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  tourDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  infoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 8,
  },
  infoText: {
    fontSize: 12,
    color: '#555',
    marginRight: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  reviewText: {
    fontSize: 12,
    color: 'gray',
  },
  priceText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e53935',
    marginTop: 4,
  },
  perPerson: {
    fontSize: 12,
    color: 'gray',
  },
  bookButton: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#6200ee',
  },
  padding: {
    padding: 16,
  },
  moreContainer: {
    alignItems: 'center',
    marginVertical: 10,
    marginBottom: 40,
  },
  moreButton: {
    borderRadius: 10,
    width: 140,
    height: 50,
    justifyContent: 'center',
  },
  moreLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  loading: {
    marginTop: 30,
  },
  review: {
    alignItems: 'center',
  },
  containerBtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 20,
  },

  btnGroup: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    width: '45%',
    paddingVertical: 20,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
    marginVertical: 8,
  },

  circleButton: {
    width: 80,
    height: 80,
    borderRadius: 50,
    backgroundColor: '#36e499ff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },

  circleButton2: {
    width: 80,
    height: 80,
    borderRadius: 50,
    backgroundColor: '#19b7f0ff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },

  circleButton3: {
    width: 80,
    height: 80,
    borderRadius: 50,
    backgroundColor: '#010d08ff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },

  icon: {
    width: '90%',
    height: '90%',
    borderRadius: 50,
    resizeMode: 'cover',
  },

  btnLabel: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
});
