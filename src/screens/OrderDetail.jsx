import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import FastImage from "react-native-fast-image";
import { useRoute } from "@react-navigation/native";
import { formatImageUrl } from "../api/api";
import QRModal from '../components/QRModal'
import RejectModal from '../components/RejectModal'

const OrderDetail = () => {
  const route = useRoute();
  const { order } = route.params || {};
  
  const [showDialog, setShowDialog] = useState(false);
  const [openReject, setOpenReject] = useState(false);

  if (!order) {
    return (  
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Không có dữ liệu đơn hàng</Text>
      </View>
    );
  }

  const handleReject = () => {
    setOpenReject(true);
  };

  const handlePay = () => {
    setShowDialog(true);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Ảnh và thông tin tour */}
      <View style={styles.card}>
        <FastImage
          source={{ uri: formatImageUrl(order?.logo)}}
          style={styles.image}
          resizeMode={FastImage.resizeMode.cover}
        />
        <Text style={styles.title}>{order.name}</Text>
        <Text style={styles.rating}>⭐ 4.8 Rất tốt | 75 đánh giá</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Địa điểm khởi hành: </Text>
          <Text style={styles.infoValue}>Hà Nội</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Ngày khởi hành: </Text>
          <Text style={styles.infoValue}>{order.start_date || "20 tháng 4"}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Đến ngày: </Text>
          <Text style={styles.infoValue}>{order.end_date || "24 tháng 4"}</Text>
        </View>

        <TouchableOpacity>
          <Text style={styles.link}>Thông tin chi tiết Tour</Text>
        </TouchableOpacity>
      </View>

      {/* Tổng tiền */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Thành tiền</Text>
        <Text style={styles.price}>
          {order?.cost?.toLocaleString()} đ
        </Text>
        <Text style={styles.note}>
          (Giá đã bao gồm thuế phí)
        </Text>
      </View>

      {/* Thông tin người thanh toán */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Thông tin người thanh toán</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Họ và tên: </Text>
          <Text style={styles.infoValue}>Team2Quan</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Số tài khoản: </Text>
          <Text style={styles.infoValue}>000111222333</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Ngân hàng: </Text>
          <Text style={styles.infoValue}>Vietcombank</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>SĐT: </Text>
          <Text style={styles.infoValue}>0987654321</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email: </Text>
          <Text style={styles.infoValue}>TwoQuanTeam@gmail.com"</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Ghi chú: </Text>
          <Text style={styles.infoValue}>Cảm ơn bạn đã tin dùng App của Team !</Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
            style={styles.payBtn}
            onPress={handlePay}
        >
            <Text style={styles.payText}>Thanh toán</Text>
        </TouchableOpacity>

        <TouchableOpacity
            style={styles.cancelBtn}
            onPress={handleReject}
        >
            <Text style={styles.cancelText}>Hủy đơn hàng</Text>
        </TouchableOpacity>
      </View>
      <QRModal showDialog={showDialog} onClose={() => setShowDialog(false)} />
      <RejectModal open={openReject} onClose={() => setOpenReject(false)} order={order}/>
    </ScrollView>
  );
};

export default OrderDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 1,
  },
  image: { width: "100%", height: 180, borderRadius: 12, marginBottom: 10 },
  title: { fontSize: 16, fontWeight: "700", color: "#222" },
  rating: { color: "#666", fontSize: 13, marginBottom: 8 },
  infoRow: { flexDirection: "row", marginTop: 3 },
  infoLabel: { fontWeight: "600", color: "#444", fontSize: 13 },
  infoValue: { color: "#555", fontSize: 13, flexShrink: 1 },
  sectionTitle: { fontWeight: "700", fontSize: 15, color: "#222" },
  price: { fontSize: 20, color: "#e53935", fontWeight: "800", marginVertical: 6 },
  note: { color: "#777", fontSize: 12 },
  noteText: { color: "#555", fontSize: 13 },
  termLink: { color: "#1877F2", marginTop: 6, fontSize: 12 },
  link: { color: "#1877F2", marginTop: 8, fontWeight: "500", fontSize: 13 },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    paddingHorizontal: 10,
    marginBottom: 20,
    },

    payBtn: {
        flex: 1,
        backgroundColor: "#1877F2",
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: "center",
        marginRight: 8,
        elevation: 2,
    },

    cancelBtn: {
        flex: 1,
        backgroundColor: "#e74c3c", 
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: "center",
        marginLeft: 8,
        elevation: 2,
    },

    payText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
    },

    cancelText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
    },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { color: "#999", fontSize: 14 },
});
