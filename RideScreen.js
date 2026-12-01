
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet
} from 'react-native';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, auth } from './firebase';

export default function RideScreen() {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [message, setMessage] = useState('');

  const requestRide = async () => {
    if (!pickup.trim() || !destination.trim()) {
      setMessage('Enter pickup and destination.');
      return;
    }

    try {
      await addDoc(collection(db, 'rides'), {
        pickup: pickup.trim(),
        destination: destination.trim(),
        passengerId: auth.currentUser?.uid || null,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setMessage('Ride request submitted!');
      setPickup('');
      setDestination('');
    } catch (error) {
      setMessage('Could not submit ride. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Request a Ride</Text>
      <TextInput
        style={styles.input}
        placeholder="Pickup location"
        value={pickup}
        onChangeText={setPickup}
      />
      <TextInput
        style={styles.input}
        placeholder="Destination"
        value={destination}
        onChangeText={setDestination}
      />
      <TouchableOpacity style={styles.button} onPress={requestRide}>
        <Text style={styles.buttonText}>Find a Driver</Text>
      </TouchableOpacity>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 25, backgroundColor: '#101820' },
  title: { color: '#F5C542', fontSize: 28, fontWeight: 'bold', marginBottom: 30 },
  input: { backgroundColor: 'white', padding: 16, borderRadius: 10, marginBottom: 15 },
  button: { backgroundColor: '#F5C542', padding: 18, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#101820', fontWeight: 'bold', fontSize: 17 },
  message: { color: 'white', marginTop: 20 }
});
