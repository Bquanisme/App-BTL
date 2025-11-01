import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Toast from 'react-native-toast-message';
import { useDispatch } from 'react-redux';
import { BookingDelete } from '../redux/sliceExample';
import { useNavigation } from '@react-navigation/native';

const RejectModal = ({ open, onClose, order }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const handleConfirmReject = async () => {
    if (order?.status !== 'pending') {
      Toast.show({
        type: 'error',
        text1: '❌ Bạn không được quyền hủy đơn hàng này!',
        position: 'top',
      });
      onClose();
      return;
    }

    try {
      await dispatch(BookingDelete({ id: order.id })).unwrap();

      Toast.show({
        type: 'success',
        text1: 'Đơn hàng đã được hủy thành công!',
        position: 'top',
      });

      onClose();
      navigation.navigate('Shopping')

    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Hủy đơn hàng thất bại!',
        text2: error?.toString() || '',
        position: 'top',
      });
    }
  };

  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Xác nhận hủy đơn hàng</Text>
          <Text style={styles.message}>
            Bạn có chắc chắn muốn hủy đơn hàng này không?
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={onClose}>
              <Text style={styles.cancelText}>Quay lại</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.btn, styles.confirmBtn]} onPress={handleConfirmReject}>
              <Text style={styles.confirmText}>Xác nhận</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default RejectModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
    elevation: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e74c3c',
    marginBottom: 10,
  },
  message: {
    textAlign: 'center',
    color: '#555',
    fontSize: 14,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  cancelBtn: {
    backgroundColor: '#bdc3c7',
  },
  confirmBtn: {
    backgroundColor: '#e74c3c',
  },
  cancelText: {
    color: '#2c3e50',
    fontWeight: '600',
  },
  confirmText: {
    color: '#fff',
    fontWeight: '600',
  },
});
