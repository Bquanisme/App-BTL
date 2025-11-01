import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
} from "react-native";
import FastImage from "react-native-fast-image";
import QR from '../assets/QRPayment.jpg'

const QRModal = ({ showDialog, onClose }) => {
  
  return (
    <Modal
      visible={showDialog}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.qrContainer}>
          <Text style={styles.title}>THANH TOÁN</Text>
          <Text style={styles.subTitle}>Chuyển Khoản QR</Text>

          <FastImage
            source={QR}
            style={styles.qrImage}
            resizeMode={FastImage.resizeMode.contain}
          />
          <Text style={styles.bankLabel}>Tên TK</Text>
          <Text style={styles.bankInfo}>Team2Quan</Text>

          <Text style={styles.bankLabel}>Số TK</Text>
          <Text style={styles.bankInfo}>000111222333</Text>

          <Text style={styles.bankLabel}>Ngân hàng</Text>
          <Text style={styles.bankInfo}>
            Vietcombank - Chi nhánh Ba Đình, Hà Nội
          </Text>

          <Pressable style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>Đóng</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default QRModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  qrContainer: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    elevation: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1877F2",
  },
  subTitle: {
    fontSize: 14,
    color: "#d63031",
    marginBottom: 12,
    fontWeight: "600",
  },
  qrImage: { width: 180, height: 180, marginVertical: 10 },
  bankLabel: { color: "#777", fontSize: 13, marginTop: 8 },
  bankInfo: { color: "#222", fontWeight: "600", fontSize: 14 },
  expireText: {
    fontSize: 12,
    color: "#888",
    marginTop: 10,
  },
  closeBtn: {
    marginTop: 16,
    backgroundColor: "#1877F2",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 24,
  },
  closeText: { color: "#fff", fontWeight: "600" },
});
