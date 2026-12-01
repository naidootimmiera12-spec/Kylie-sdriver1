
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';

export default function RegisterScreen({ role, onRegistered }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const register = async () => {
    try {
      const result = await createUserWithEmailAndPassword(
        auth, email.trim(), password
      );
      await result.user.updateProfile?.({ displayName: name });
      onRegistered();
    } catch (e) {
      setError('Registration failed. Check your details.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{role} Registration</Text>
      <TextInput style={styles.input} placeholder="Full name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password (6+ characters)" value={password} onChangeText={setPassword} secureTextEntry />
      {!!error && <Text style={styles.error}>{error}</Text>}
      <TouchableOpacity style={styles.button} onPress={register}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 25, backgroundColor: '#101820' },
  title: { color: '#F5C542', fontSize: 26, marginBottom: 25 },
  input: { backgroundColor: 'white', padding: 15, marginBottom: 15, borderRadius: 10 },
  button: { backgroundColor: '#F5C542', padding: 17, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#101820', fontWeight: 'bold' },
  error: { color: '#ff7777', marginBottom: 12 }
});
