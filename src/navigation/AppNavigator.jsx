import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BottomNav from './BottomNav';
import ProfileScreen from '../screens/ProfileScreen';
import { setAuthFromStorage } from '../redux/sliceExample';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const { token } = useSelector(state => state.example);

  useEffect(() => {
    const restoreLogin = async () => {
      try {
        const savedToken = await AsyncStorage.getItem('token');
        const savedUser = await AsyncStorage.getItem('user-data');

        if (savedToken && savedUser) {
          dispatch(
            setAuthFromStorage({
              token: savedToken,
              user: JSON.parse(savedUser),
            }),
          );
        }
      } catch (err) {
        console.log('Error restoring login:', err);
      } finally {
        setLoading(false);
      }
    };

    restoreLogin();
  }, [dispatch]);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="red" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {token ? (
          <Stack.Screen name="HomeMain" component={BottomNav} />
        ) : (
          <Stack.Screen name="Profile" component={ProfileScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
