import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import firestore from '@react-native-firebase/firestore';

const SummaryScreen = ({ navigation }) => {
  const [summaryData, setSummaryData] = useState({});

  // for local storage
  // useEffect(() => {
  //   const fetchData = async () => {
  //     const stored = await AsyncStorage.getItem('flatSelections');
  //     if (stored) setSummaryData(JSON.parse(stored));
  //   };
  //   fetchData();
  // }, []);

  // Helper function to calculate the total price for a room

  // for firestore
  useEffect(() => {
    // 2. Setup a listener for all flats (assuming you want to show all flatTypes)
    const fetchData = firestore()
      .collection('flatSelections')
      .onSnapshot(
        querySnapshot => {
          const data = {};
          querySnapshot.forEach(documentSnapshot => {
            // documentSnapshot.id is the flatType (e.g., '3BHK Flat')
            data[documentSnapshot.id] = documentSnapshot.data();
          });
          setSummaryData(data);
        },
        error => {
          console.error('Firestore subscription error:', error);
          Alert.alert('Error', 'Could not fetch summary data from Firebase.');
        },
      );

    // Stop listening for updates when the component unmounts
    return () => fetchData();
  }, []);

  const calculateRoomTotal = items => {
    return Object.values(items).reduce((total, item) => {
      // item is an object: { count: N, price: P }
      return total + item.count * item.price;
    }, 0);
  };

  // Helper function to calculate the total price for a flat
  const calculateFlatTotal = rooms => {
    return Object.values(rooms).reduce((flatTotal, items) => {
      return flatTotal + calculateRoomTotal(items);
    }, 0);
  };

  const formatPrice = price => {
    return price.toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    });
  };
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}> Summary</Text>

      {Object.keys(summaryData).length === 0 ? (
        <Text style={styles.noData}>No data available</Text>
      ) : (
        Object.entries(summaryData).map(([flat, rooms]) => {
          const flatTotal = calculateFlatTotal(rooms);
          return (
            <View key={flat} style={styles.flatSection}>
              <Text style={styles.flatTitle}>{flat}</Text>
              <Text style={styles.totalText}>
                Total Flat Value: **{formatPrice(flatTotal)}**
              </Text>

              {Object.entries(rooms).map(([room, items]) => {
                const roomTotal = calculateRoomTotal(items);
                return (
                  <View key={room} style={styles.roomSection}>
                    <Text style={styles.roomTitle}>
                      • {room} (Value: {formatPrice(roomTotal)})
                    </Text>

                    {Object.entries(items)
                      // Filter for items with a count > 0
                      .filter(([_, item]) => item.count > 0)
                      .map(([itemName, itemData]) => (
                        <Text key={itemName} style={styles.itemText}>
                          {itemName}: {itemData.count} @{' '}
                          {formatPrice(itemData.price)} each
                        </Text>
                      ))}
                  </View>
                );
              })}
            </View>
          );
        })
      )}

      <TouchableOpacity
        style={styles.clearButton}
        // onPress={async () => {
        // await AsyncStorage.removeItem('flatSelections');
        // setSummaryData({});}}

        // for firestore
        onPress={async () => {
          // 3. Clear all data from the 'flatSelections' collection
          try {
            const querySnapshot = await firestore()
              .collection('flatSelections')
              .get();
            const batch = firestore().batch();

            querySnapshot.forEach(doc => {
              batch.delete(doc.ref);
            });

            await batch.commit();

            // The listener will automatically update setSummaryData to {}
            Alert.alert(
              'Cleared!',
              'All selection data has been removed from Firebase.',
            );
          } catch (error) {
            console.error('Error clearing data from Firebase:', error);
            Alert.alert('Error', 'Failed to clear data from Firebase.');
          }
        }}
      >
        <Text style={styles.clearButtonText}> Clear All</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default SummaryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  flatSection: {
    marginBottom: 20,
  },
  flatTitle: {
    fontSize: 22,
    color: '#007bff',
    fontWeight: '700',
  },
  roomSection: {
    marginLeft: 15,
    marginTop: 10,
  },
  roomTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  itemText: {
    fontSize: 18,
    marginLeft: 10,
    color: '#333',
  },
  clearButton: {
    backgroundColor: '#969696ff',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  noData: {
    fontSize: 18,
    textAlign: 'center',
    color: 'gray',
  },
});
