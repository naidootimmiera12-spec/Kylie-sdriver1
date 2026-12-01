
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';

export default function AdminScreen({ onLogout }) {
  const [pendingCars, setPendingCars] = useState(0);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'cars'),
      snapshot => {
        const pending = snapshot.docs.filter(
          doc => doc.data().status === 'pending'
        );
        setPendingCars(pending.length);
      },
      error => console.log('Could not load cars:', error)
    );

    return unsubscribe;
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Kyle's Driver Admin</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Pending Cars</Text>
        <Text style={styles.number}>{pendingCars}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={onLogout}>
        <Text style={styles.buttonText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 25, backgroundColor: '#101820' },
  title: { color: '#F5C542', fontSize: 27, fontWeight: 'bold', marginBottom: 35 },
  card: { backgroundColor: '#202d38', padding: 30, borderRadius: 15, alignItems: 'center' },
  label: { color: 'white', fontSize: 18 },
  number: { color: '#F5C542', fontSize: 45, fontWeight: 'bold', marginTop: 10 },
  button: { backgroundColor: '#F5C542', padding: 17, borderRadius: 10, marginTop: 30, alignItems: 'center' },
  buttonText: { color: '#101820', fontWeight: 'bold', fontSize: 17 }
});
