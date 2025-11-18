import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const flats = [
  { id: 1, name: '1 BHK', screen: '1BHK' },
  { id: 2, name: '2 BHK', screen: '2BHK' },
  { id: 3, name: '3 BHK', screen: '3BHK' },
  { id: 4, name: '4 BHK', screen: '4BHK' },
];
const FlatsScreen = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>What type of flat are you looking for?</Text>
      <ScrollView contentContainerStyle={styles.cardContainer}>
        {flats.map(flat => (
          <TouchableOpacity
            key={flat.id}
            style={styles.card}
            onPress={() => navigation.navigate(flat.screen)}
          >
            <Image
              source={require('../assets/flats.jpg')}
              style={styles.cardImage}
              resizeMode="cover"
            />
            <Text style={styles.cardText}>{flat.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 16,
    paddingTop: 50,

  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  cardContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#f0f0f0',
    width: '80%',
    height: 200,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardText: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 10,
    color: '#000000ff',
  },
  cardImage: {
    width: '80%',
    height: 100,
  },
});

export default FlatsScreen;
