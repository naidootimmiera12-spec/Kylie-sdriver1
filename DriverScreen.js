
import React, { useEffect, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView
} from 'react-native';
import {
  collection, query, where, onSnapshot,
  doc, updateDoc
} from 'firebase/firestore';
import { db, auth } from './firebase';

export default function DriverScreen() {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, 'rides'),
      where('status', '==', 'pending')
    );

    return onSnapshot(q, snapshot => {
      setRides(snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
      })));
    });
  }, []);

  const acceptRide = async (rideId) => {
    await updateDoc(doc(db, 'rides', rideId), {
      status: 'accepted',
      driverId: auth.currentUser?.uid
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Driver Dashboard</Text>

      {rides.map(ride => (
        <View key={ride.id} style={styles.card}>
          <Text style={styles.text}>Pickup: {ride.pickup}</Text>
          <Text style={styles.text}>Destination: {ride.destination}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => acceptRide(ride.id)}
          >
            <Text style={styles.buttonText}>Accept Ride</Text>
          </TouchableOpacity>
        </View>
      ))}

      {rides.length === 0 && (
        <Text style={styles.text}>No pending rides currently.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#101820', padding: 20 },
  title: { color: '#F5C542', fontSize: 28, fontWeight: 'bold', marginBottom: 25 },
  card: { backgroundColor: '#263746', padding: 20, borderRadius: 12, marginBottom: 15 },
  text: { color: 'white', fontSize: 16, marginBottom: 10 },
  button: { backgroundColor: '#F5C542', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#101820', fontWeight: 'bold' }
});
