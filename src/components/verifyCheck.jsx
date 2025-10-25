import * as React from 'react';
import {
  Modal,
  Portal,
  Text,
  Button,
  useTheme,
  Card,
  TextInput,
} from 'react-native-paper';
import { StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { verify } from '../redux/sliceExample';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';

const VerifyCheck = ({ open, setOpen, email, auth }) => {
  const theme = useTheme();
  const [code, setCode] = React.useState('');
  const dispatch = useDispatch();
  const navigation = useNavigation();

  // console.log(email);

  const handleCheckVerify = async () => {
    try {
      await dispatch(
        verify({
          email,
          code,
        }),
      ).unwrap();

      Toast.show({
        type: 'success',
        text1: 'Xác minh thành công 🎉',
        text2: `Bây giờ bạn đã có thể đăng nhập được rồi đó!`,
        position: 'top',
      });

      hideModal();
      navigation.navigate('Login');
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Xác thực thất bại!',
        text2: 'Hãy xem lại số của bạn!',
        position: 'top',
      });
    }
  };

  const hideModal = () => setOpen(false);

  return (
    <Portal>
      <Modal
        visible={open}
        onDismiss={hideModal}
        contentContainerStyle={styles.containerStyle}
        dismissable={false}
      >
        <Card style={styles.card}>
          <Text style={[styles.title, { color: theme.colors.primary }]}>
            🔒 Xác minh Email
          </Text>

          <Text style={styles.message}>
            Nhập mã xác thực được gửi tới email của bạn.
          </Text>

          <TextInput
            mode="outlined"
            label="Mã xác thực"
            value={code}
            onChangeText={setCode}
            style={styles.input}
          />

          <Button
            mode="contained"
            onPress={handleCheckVerify}
            style={[styles.button, { backgroundColor: theme.colors.primary }]}
          >
            Xác nhận
          </Button>
        </Card>
      </Modal>
    </Portal>
  );
};

export default VerifyCheck;

const styles = StyleSheet.create({
  containerStyle: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 16,
    marginHorizontal: 20,
  },
  card: {
    width: '100%',
    padding: 20,
    elevation: 4,
    borderRadius: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  message: {
    textAlign: 'center',
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
  },
  input: {
    marginBottom: 20,
  },
  button: {
    borderRadius: 8,
  },
});
