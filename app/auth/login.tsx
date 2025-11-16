import HeaderComponent from '@/components/HeaderComponent';
import { saveData } from '@/utils/storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

import { apiFetch, saveToken } from '../../utils/apiClient';


function Heading() {
  return (
    <View>
      <Text style={styles.heading}>Login</Text>
      <Text style={styles.subHeading}>Welcome back 👋</Text>
      <Text style={styles.subHeading}>Happy to see you again!</Text>
    </View>
  );
}

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    console.log({ email, password });

    try {
      const res = await apiFetch<{ token?: string; message?: string }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email,
          password,
        }),
      });

      // 🔹 Handle fetch/network error
      if (!res.ok) {
        console.error('Login failed:', res);
        Alert.alert('Login failed', res.data?.message || 'Please try again later.');
        return;
      }

      // 🔹 Handle missing token
      if (!res.data?.token) {
        Alert.alert('Failed to login', 'Invalid credentials or no token returned.');
        return;
      }

      // 🔹 Save token locally
      await saveToken(res.data.token);
      await saveData("userInfo", res.data.user);
      console.log('Token saved:', res.data.token);
      router.replace("/dashboard/page");

    } catch (err) {
      console.error('Unexpected error during login:', err);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  return (
    <LinearGradient
      colors={['#ffffffff', '#ffffffff']}
      style={{ flex: 1 }}
    >
      <HeaderComponent HeaderTextComponent={<Heading />} />

      <View style={styles.formContainer}>
        <View style={styles.card}>
          {/* Email */}
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          {/* Password */}
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#999"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {/* Login Button */}
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          {/* Bottom Text */}
          <TouchableOpacity onPress={() => { router.replace("/auth/signup") }}>
            <Text style={styles.footerText}>
              Don't have an account?{' '}
              <Text style={styles.linkText}>Sign up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 36,
    textAlign: 'center',
    fontWeight: '700',
    color: 'white',
    marginTop: 10,
  },
  subHeading: {
    textAlign: 'center',
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 40
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 25,
    paddingVertical: 30,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 8,
  },
  label: {
    fontWeight: '600',
    fontSize: 15,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    backgroundColor: '#F6F6F6',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectBox: {
    backgroundColor: '#F6F6F6',
    borderRadius: 10,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectText: {
    color: '#333',
    fontSize: 16,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdown: {
    backgroundColor: '#fff',
    width: 220,
    borderRadius: 10,
    elevation: 5,
    overflow: 'hidden',
  },
  option: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#7B5FDA',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 17,
  },
  footerText: {
    textAlign: 'center',
    marginTop: 15,
    color: '#666',
    fontSize: 14,
  },
  linkText: {
    color: '#7B5FDA',
    fontWeight: '600',
  },
});
