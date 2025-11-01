import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import FastImage from "react-native-fast-image";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { getListOrder } from "../redux/sliceExample";
import { formatImageUrl } from "../api/api";

const ITEMS_PER_PAGE = 10;

const ShoppingScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const { listOrder, loading, error } = useSelector((state) => state.example);

  const [page, setPage] = useState(1);
  const [orders, setOrders] = useState([]);
  const totalPage = Math.ceil(listOrder.length / ITEMS_PER_PAGE);

  useEffect(() => {
    dispatch(getListOrder());
  }, [dispatch]);

  useEffect(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    setOrders(listOrder.slice(start, end));
  }, [page, listOrder]);

  useEffect(() => {
    if (error) {
      Alert.alert("Lỗi", error);
    }
  }, [error]);

  const renderStatus = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return <Text style={[styles.status, { color: "#125df3ff" }]}>Chờ xác nhận</Text>;
      case "ending":
        return <Text style={[styles.status, { color: "#ef9c01ff" }]}>Đã kết thúc</Text>;
      case "cancel":
        return <Text style={[styles.status, { color: "#b92929ff" }]}>Đã bị hủy</Text>;
      case "access":
        return <Text style={[styles.status, { color: "#3fb929ff" }]}>Đã hoàn thành</Text>;
      default:
        return <Text style={[styles.status, { color: "#7f8c8d" }]}>Không rõ</Text>;
    }
  };

  if (loading)
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#1877F2" />
      </View>
    );

  return (
    <View style={styles.container}>
      <ScrollView>
        {orders.map((item) => (
          <View key={item.id} style={styles.card}>
            <FastImage
              style={styles.image}
              source={{ uri: formatImageUrl(item.logo) }}
              resizeMode={FastImage.resizeMode.cover}
            />
            <View style={styles.info}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.text}>Giá: {item.cost?.toLocaleString()}đ</Text>
              {renderStatus(item.status)}

              <TouchableOpacity
                style={styles.detailBtn}
                onPress={() => navigation.navigate("OrderDetail", { order: item })}
              >
                <Text style={styles.detailText}>Xem chi tiết</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {orders.length === 0 && (
          <Text style={styles.empty}>Chưa có đơn hàng nào.</Text>
        )}
      </ScrollView>

      {listOrder.length > 0 && (
        <View style={styles.pagination}>
          <TouchableOpacity
            disabled={page === 1}
            style={[styles.pageBtn, page === 1 && styles.disabledBtn]}
            onPress={() => setPage(page - 1)}
          >
            <Text style={styles.pageText}>← Trang trước</Text>
          </TouchableOpacity>

          <Text style={styles.pageNumber}>
            {page}/{totalPage}
          </Text>

          <TouchableOpacity
            disabled={page === totalPage}
            style={[styles.pageBtn, page === totalPage && styles.disabledBtn]}
            onPress={() => setPage(page + 1)}
          >
            <Text style={styles.pageText}>Trang sau →</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default ShoppingScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    margin: 8,
    padding: 10,
    elevation: 1,
  },
  image: { width: 80, height: 80, borderRadius: 10 },
  info: { flex: 1, marginLeft: 10 },
  title: { fontWeight: "700", fontSize: 15, color: "#222" },
  text: { fontSize: 13, color: "#555", marginTop: 2 },
  status: { fontWeight: "600", marginTop: 4 },
  detailBtn: {
    backgroundColor: "#1877F2",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginTop: 8,
  },
  detailText: { color: "#fff", fontSize: 13, fontWeight: "500" },
  pagination: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#eee",
  },
  pageBtn: {
    backgroundColor: "#1877F2",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  disabledBtn: { backgroundColor: "#ccc" },
  pageText: { color: "#fff", fontSize: 14, fontWeight: "600" },
  pageNumber: { fontWeight: "600", fontSize: 14, color: "#333" },
  empty: { textAlign: "center", marginTop: 20, color: "#777" },
});
