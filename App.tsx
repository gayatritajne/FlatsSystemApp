import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FlatsScreen from './screens/FlatsScreen';
import OneBHK from './screens/OneBHK';
import TwoBHK from './screens/TwoBHK';
import ThreeBHK from './screens/ThreeBHK';
import FourBHK from './screens/FourBHK';
import RoomDetails from './screens/RoomDetails';
import SummaryScreen from './screens/SummaryScreen';
import { Text, TouchableOpacity } from 'react-native';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* <Stack.Screen name="Flats" component={FlatsScreen} /> */}
        <Stack.Screen
          name="Flats"
          component={FlatsScreen}
          options={({ navigation }) => ({
            title: 'Flats',
            headerRight: () => (
              <TouchableOpacity
                onPress={() => navigation.navigate('Summary')}
                style={{ marginRight: 10 }} 
              >
                <Text
                  style={{
                    color: '#000',
                    fontSize: 17,
                    fontWeight: '600',
                  }}
                >
                  Summary
                </Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen name="1BHK" component={OneBHK} />
        <Stack.Screen name="2BHK" component={TwoBHK} />
        <Stack.Screen name="3BHK" component={ThreeBHK} />
        <Stack.Screen name="4BHK" component={FourBHK} />
        <Stack.Screen name="RoomDetails" component={RoomDetails} />
        <Stack.Screen name="Summary" component={SummaryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
