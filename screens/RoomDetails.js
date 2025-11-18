import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SummaryScreen from './SummaryScreen';
import firestore from '@react-native-firebase/firestore';

const RoomDetails = ({ route, navigation }) => {
  const { roomName, flatType } = route.params;

  // Define items for each room
  const roomItems = {
    Bedroom1: [
      { name: 'Bed', price: 15000 },
      { name: 'Wardrobe', price: 10000 },
      { name: 'Couch', price: 8000 },
      { name: 'Window', price: 3000 },
      { name: 'Chair', price: 1500 },
      { name: 'Attached Washroom', price: 20000 },
      { name: 'Lights', price: 500 },
      { name: 'Fan', price: 2000 },
      { name: 'AC', price: 25000 },
    ],
    Bedroom2: [
      { name: 'Bed', price: 15000 },
      { name: 'Wardrobe', price: 10000 },
      { name: 'Couch', price: 8000 },
      { name: 'Window', price: 3000 },
      { name: 'Chair', price: 1500 },
      { name: 'Attached Washroom', price: 20000 },
      { name: 'Lights', price: 500 },
      { name: 'Fan', price: 2000 },
      { name: 'AC', price: 25000 },
    ],
    Bedroom3: [
      { name: 'Bed', price: 15000 },
      { name: 'Wardrobe', price: 10000 },
      { name: 'Couch', price: 8000 },
      { name: 'Window', price: 3000 },
      { name: 'Chair', price: 1500 },
      { name: 'Attached Washroom', price: 20000 },
      { name: 'Lights', price: 500 },
      { name: 'Fan', price: 2000 },
      { name: 'AC', price: 25000 },
    ],
    Bedroom4: [
      { name: 'Bed', price: 15000 },
      { name: 'Wardrobe', price: 10000 },
      { name: 'Couch', price: 8000 },
      { name: 'Window', price: 3000 },
      { name: 'Chair', price: 1500 },
      { name: 'Attached Washroom', price: 20000 },
      { name: 'Lights', price: 500 },
      { name: 'Fan', price: 2000 },
      { name: 'AC', price: 25000 },
    ],
    Hall: [
      { name: 'Sofa', price: 22000 },
      { name: 'TV', price: 35000 },
      { name: 'Table', price: 5000 },
      { name: 'Curtains', price: 2500 },
      { name: 'Window', price: 3000 },
      { name: 'Fan', price: 2000 },
      { name: 'Lights', price: 500 },
      { name: 'AC', price: 25000 },
    ],
    Kitchen: [
      { name: 'Fridge', price: 30000 },
      { name: 'Gas Stove', price: 7000 },
      { name: 'Sink', price: 4000 },
      { name: 'Cabinets', price: 15000 },
      { name: 'Window', price: 3000 },
      { name: 'mixer', price: 2000 },
      { name: 'Dining Table', price: 12000 },
      { name: 'Pooja Ghar', price: 3000 },
      { name: 'Lights', price: 500 },
      { name: 'Exhaust Fan', price: 1500 },
    ],
  };

  // Initialize counters for items
  const [counts, setCounts] = useState(
    roomItems[roomName].reduce(
      (acc, item) => ({
        ...acc,
        //  [item]: 0
        [item.name]: { count: 0, price: item.price },
      }),
      {},
    ),
  );

  // Increment / Decrement
  const updateCount = (item, delta) => {
    setCounts(prev => ({
      ...prev,
      // [item]: Math.max(0, prev[item] + delta), // prevent going below 0
      [item]: {
        ...prev[item],
        count: Math.max(0, prev[item].count + delta), // prevent going below 0
      },
    }));
  };

  const formatPrice = price => {
    return price.toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    });
  };
  // Save data to AsyncStorage
  // const saveData = async () => {
  //   try {
  //     const existingData = await AsyncStorage.getItem('flatSelections');
  //     const parsed = existingData ? JSON.parse(existingData) : {};

  //     // Merge current data into saved data
  //     const updatedData = {
  //       ...parsed,
  //       [flatType]: {
  //         ...(parsed[flatType] || {}),
  //         [roomName]: counts,
  //       },
  //     };

  //     await AsyncStorage.setItem('flatSelections', JSON.stringify(updatedData));
  //     Alert.alert('Saved!', `${roomName} data saved successfully!`);

  //     // Navigate to summary
  //     //   navigation.navigate('Summary');
  //   } catch (error) {
  //     console.error('Error saving data:', error);
  //   }
  // };

  // updated saveData function to save data into firebase
  const saveData = async () => {
    try {
      // 1. FILTER the data: Create a new object containing only items where count > 0
      const filteredCounts = Object.entries(counts).reduce(
        (acc, [itemName, itemData]) => {
          if (itemData.count > 0) {
            acc[itemName] = itemData;
          }
          return acc;
        },
        {},
      );

      // Check if there is any data to save after filtering
      if (Object.keys(filteredCounts).length === 0) {
        Alert.alert(
          'No Items Selected',
          'Select at least one item before saving.',
        );
        return; // Stop the function if nothing is selected
      }

      // 2. Define the Firestore document reference
      const flatRef = firestore().collection('flatSelections').doc(flatType);

      // 3. Get existing data (optional, for merging with other rooms if needed)
      const docSnapshot = await flatRef.get();
      const existingData = docSnapshot.exists ? docSnapshot.data() : {};

      // 4. Update the room-specific data with the FILTERED counts
      const updatedData = {
        ...existingData,
        [roomName]: filteredCounts, // Use the filtered data here
      };

      // 5. Write the merged data back to Firestore
      await flatRef.set(updatedData, { merge: true });

      Alert.alert('Saved!', `${roomName} data saved successfully to Firebase!`);
    } catch (error) {
      console.error('Error saving data to Firebase:', error);
      // You might also want to check for and report the 'ReferenceError' here
      Alert.alert('Error', 'Failed to save data to Firebase.');
    }
  };
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>{roomName} Details</Text>

        {roomItems[roomName].map(item => {
          const currentItemData = counts[item.name];
          // const priceToDisplay = currentItemData.count === 0
          // ? currentItemData.price
          // : currentItemData.count * currentItemData.price;
          const priceToDisplay = currentItemData.count * currentItemData.price;

          return (
            <View key={item.name} style={styles.row}>
              <Text style={styles.item}>{item.name}</Text>

              {/* Dynamic Total Price (count * price) */}
              <Text style={styles.item}>{formatPrice(priceToDisplay)}</Text>

              {/* Counter */}
              <View style={styles.counter}>
                <TouchableOpacity
                  style={styles.counterButton}
                  onPress={() => updateCount(item.name, -1)}
                >
                  <Text style={styles.counterButtonText}>−</Text>
                </TouchableOpacity>

                <Text style={styles.count}>{currentItemData.count}</Text>

                <TouchableOpacity
                  style={styles.counterButton}
                  onPress={() => updateCount(item.name, 1)}
                >
                  <Text style={styles.counterButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.SaveButtonContainer}>
        <TouchableOpacity style={styles.saveButton} onPress={saveData}>
          <Text style={styles.saveButtonText}> Save </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => navigation.navigate('Summary')}
        >
          <Text style={styles.saveButtonText}> Summary </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
  },
  item: {
    fontSize: 16,
    fontWeight: '500',
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  count: {
    fontSize: 16,
    marginHorizontal: 10,
  },
  button: {
    width: 30,
    height: 30,
  },
  counterButton: {
    backgroundColor: '#808080ff',
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  counterButtonText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  SaveButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: '#767879ff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default RoomDetails;
