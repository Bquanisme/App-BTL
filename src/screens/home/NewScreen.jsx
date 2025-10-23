import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';

const NewScreen = () => {
  const navigation = useNavigation();
  return (
    <View>
      <Card>
        <Card.Content>
          <Text variant="titleLarge">NewScreen</Text>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('HomeMain')}
          >
            +
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
};

export default NewScreen;
