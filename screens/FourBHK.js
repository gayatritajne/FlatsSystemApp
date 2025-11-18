// screens/OneBHK.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const FourBHK = ({ navigation }) => {
  const rooms = [
    { id: 1, name: 'Bedroom1', image: require('../assets/bedroom.jpg') },
    { id: 2, name: 'Bedroom2', image: require('../assets/bedroom1.jpg') },
    { id: 3, name: 'Bedroom3', image: require('../assets/bedroom2.jpg') },
    { id: 4, name: 'Bedroom4', image: require('../assets/bedroom3.jpg') },
    { id: 5, name: 'Hall', image: require('../assets/hall.jpg') },
    { id: 6, name: 'Kitchen', image: require('../assets/kichen.jpg') },
  ];

  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>4 BHK Flat</Text>
        {rooms.map(room => (
          <TouchableOpacity
            key={room.id}
            onPress={() =>
              navigation.navigate('RoomDetails', {
                roomName: room.name,
                flatType: '4BHK',
              })
            }
          >
            <View key={room.id} style={styles.card}>
              <Image source={room.image} style={styles.image} />
              <Text style={styles.text}>{room.name}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    alignItems: 'center',
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 10,
    borderRadius: 10,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
  },
});

export default FourBHK;
