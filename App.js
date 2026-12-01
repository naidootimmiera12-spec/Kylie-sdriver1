
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

export default function App() {
  const [mode, setMode] = useState('home');

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.logo}>KYLE'S DRIVER</Text>
      <Text style={styles.subtitle}>Your journey, our priority</Text>

      {mode === 'home' ? (
        <>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setMode('passenger')}
          >
            <Text style={styles.buttonText}>Passenger Mode</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setMode('driver')}
          >
            <Text style={styles.buttonText}>Driver Mode</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.heading}>
            {mode === 'driver' ? 'Driver Dashboard' : 'Passenger Dashboard'}
          </Text>
          <Text style={styles.info}>
            Welcome to Kyle's Driver!
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setMode('home')}
          >
            <Text style={styles.buttonText}>Back to Home</Text>
          </TouchableOpacity>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101820',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  logo: {
    color: '#F5C542',
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    color: 'white',
    marginBottom: 50,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#F5C542',
    padding: 18,
    borderRadius: 12,
    width: '100%',
    marginBottom: 18,
    alignItems: 'center',
  },
  buttonText: {
    color: '#101820',
    fontWeight: 'bold',
    fontSize: 18,
  },
  heading: {
    color: '#F5C542',
    fontSize: 25,
    marginBottom: 20,
  },
  info: {
    color: 'white',
    marginBottom: 25,
  },
});
