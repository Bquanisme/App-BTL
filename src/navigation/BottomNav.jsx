import * as React from 'react';
import { BottomNavigation } from 'react-native-paper';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/home/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ProfileInfo from '../screens/ProfileInfo';
import HotelScreen from '../screens/room/HotelScreen';
import HotelDetail from '../screens/room/HotelDetail';
import TourScreen from '../screens/tour/TourScreen';
import TourDetail from '../screens/tour/TourDetail';
import NewScreen from '../screens/home/NewScreen';

const Stack = createNativeStackNavigator();

//Navigation
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Room" component={HotelScreen} />
      <Stack.Screen name="Tour" component={TourScreen} />
      <Stack.Screen name="News" component={NewScreen} />
      <Stack.Screen name="RoomDetail" component={HotelDetail} />
      <Stack.Screen name="TourDetail" component={TourDetail} />
    </Stack.Navigator>
  );
}

//Bottom navigation
export default function BottomNav() {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    {
      key: 'home',
      title: 'Home',
      focusedIcon: 'home',
      unfocusedIcon: 'home-outline',
    },
    {
      key: 'settings',
      title: 'Settings',
      focusedIcon: 'cog',
      unfocusedIcon: 'cog-outline',
    },
    {
      key: 'profile',
      title: 'Profile',
      focusedIcon: 'account',
      unfocusedIcon: 'account-outline',
    },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    home: HomeStack,
    settings: SettingsScreen,
    profile: ProfileInfo,
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
    />
  );
}
