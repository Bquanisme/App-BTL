import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import HomeScreen from '../screens/home/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ProfileInfo from '../screens/ProfileInfo';
import HotelScreen from '../screens/room/HotelScreen';
import HotelDetail from '../screens/room/HotelDetail';
import TourScreen from '../screens/tour/TourScreen';
import TourDetail from '../screens/tour/TourDetail';
import NewScreen from '../screens/home/NewScreen';
import HelpScreen from '../screens/HelpScreen';
import ShoppingScreen from '../screens/ShoppingScreen';
import OrderDetail from '../screens/OrderDetail';
import EditProfileScreen from '../screens/EditProfileScreen'
import ChangePasswordScreen from '../screens/ChangePasswordScreen'

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Home Stack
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
      <Stack.Screen name="ProfileInfo" component={ProfileInfo} />
    </Stack.Navigator>
  );
}

// Settings Stack
function SettingsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="SettingsMain"
        component={SettingsScreen}
        options={{ 
          headerShown: false, 
        }}
      />
      <Stack.Screen name="Shopping" component={ShoppingScreen} />
      <Stack.Screen name="OrderDetail" component={OrderDetail} />
      <Stack.Screen name="Help" component={HelpScreen} />
      <Stack.Screen name="ProfileInfo" component={ProfileInfo} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
    </Stack.Navigator>
  );
}

// Hàm render icon
const renderTabIcon = (routeName, color, size) => {
  let iconName;
  switch (routeName) {
    case 'Home':
      iconName = 'home-outline';
      break;
    case 'News':
      iconName = 'newspaper-variant-outline';
      break;
    case 'Settings':
      iconName = 'cog-outline';
      break;
    default:
      iconName = 'circle-outline';
  }
  return <Icon name={iconName} color={color} size={size} />;
};

// Bottom Navigator
export default function BottomNav() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color, size }) => renderTabIcon(route.name, color, size),
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="News" component={NewScreen} />
      <Tab.Screen name="Settings" component={SettingsStack} />
    </Tab.Navigator>
  );
}
