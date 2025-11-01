import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  TouchableOpacity,
  Platform,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { postCheckRoom } from "../../redux/sliceExample";

const HotelDialog = ({ open, handleClose, id }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.example);

  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  const formatDate = (date) =>
    `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}/${date.getFullYear()}`;

  const handleSubmitCheck = async () => {
    if (!startDate || !endDate) {
      Toast.show({
        type: "error",
        text1: "Thiếu thông tin",
        text2: "Vui lòng chọn ngày bắt đầu và kết thúc",
        position: "top",
      });
      return;
    }

    try {
      await dispatch(
        postCheckRoom({
          id_room: id,
          id_user: user?.id,
          start_date: formatDate(startDate),
          end_date: formatDate(endDate),
        })
      );

      Toast.show({
        type: "success",
        text1: "Đặt phòng thành công 🎉",
        text2: "Phòng đã chuyển vào giỏ hàng của bạn!",
        position: "top",
      });

      handleClose();
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Lỗi đặt hàng ❌",
        text2: "Vui lòng thử lại sau.",
        position: "top",
      });
    }
  };

  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={handleClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>ĐẶT NGÀY</Text>
          <Text style={styles.subTitle}>Hãy chọn ngày bạn muốn</Text>

          <View style={styles.dateBox}>
            <Text style={styles.label}>Ngày bắt đầu</Text>
            <TouchableOpacity onPress={() => setShowStart(true)} style={styles.input}>
              <Text>{formatDate(startDate)}</Text>
            </TouchableOpacity>

            {showStart && (
              <DateTimePicker
                value={startDate}
                mode="date"
                display="calendar"
                onChange={(event, date) => {
                  setShowStart(Platform.OS === "ios");
                  if (date) setStartDate(date);
                }}
              />
            )}

            <Text style={[styles.label, { marginTop: 10 }]}>Ngày kết thúc</Text>
            <TouchableOpacity onPress={() => setShowEnd(true)} style={styles.input}>
              <Text>{formatDate(endDate)}</Text>
            </TouchableOpacity>

            {showEnd && (
              <DateTimePicker
                value={endDate}
                mode="date"
                display="calendar"
                onChange={(event, date) => {
                  setShowEnd(Platform.OS === "ios");
                  if (date) setEndDate(date);
                }}
              />
            )}
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#1877F2" }]}
            onPress={handleSubmitCheck}
          >
            <Text style={styles.buttonText}>Xác nhận</Text>
          </TouchableOpacity>

          <Pressable style={styles.closeBtn} onPress={handleClose}>
            <Text style={styles.closeText}>Đóng</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default HotelDialog;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    elevation: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1877F2",
    textAlign: "center",
  },
  subTitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 12,
  },
  label: {
    color: "#777",
    fontSize: 13,
    marginTop: 6,
  },
  dateBox: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 4,
  },
  button: {
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  closeBtn: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#1877F2",
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: "center",
  },
  closeText: {
    color: "#1877F2",
    fontWeight: "600",
    fontSize: 15,
  },
});
