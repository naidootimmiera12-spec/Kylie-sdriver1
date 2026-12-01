
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import LoginScreen from './LoginScreen';
import AdminScreen from './AdminScreen';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState('home');

  useEffect(() => {
    return onAuthStateChanged(auth, currentUser => {
      setUser(currentUser);
      setLoading(false);
    });
  }, []);

  if (loading) return null;

  if (user) {
    return (
      <AdminScreen onLogout={() => signOut(auth)} />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>KYLE'S DRIVER</Text>
      <Text style={styles.subtitle}>Your journey, our priority</Text>

      {mode === 'home' ? (
        <>
          <TouchableOpacity style={styles.button}
            onPress={() => setMode('passenger')}>
            <Text style={styles.buttonText}>Passenger Mode</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button}
            onPress={() => setMode('driver')}>
            <Text style={styles.buttonText}>Driver Mode</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.admin}
            onPress={() => setMode('admin')}>
            <Text style={styles.buttonText}>Admin Login</Text>
          </TouchableOpacity>
        </>
      ) : mode === 'admin' ? (
        <LoginScreen onLogin={() => {}} />
      ) : (
        <>
          <Text style={styles.subtitle}>
            {mode === 'driver' ? 'Driver Mode' : 'Passenger Mode'}
          </Text>
          <TouchableOpacity style={styles.button}
            onPress={() => setMode('home')}>
            <Text style={styles.buttonText}>Back</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101820', justifyContent: 'center', alignItems: 'center', padding: 25 },
  title: { color: '#F5C542', fontSize: 32, fontWeight: 'bold' },
  subtitle: { color: 'white', marginVertical: 25, fontSize: 18 },
  button: { backgroundColor: '#F5C542', padding: 18, borderRadius: 12, width: '100%', marginBottom: 18, alignItems: 'center' },
  admin: { backgroundColor: '#52616b', padding: 18, borderRadius: 12, width: '100%', alignItems: 'center' },
  buttonText: { color: '#101820', fontWeight: 'bold', fontSize: 18 }
});
