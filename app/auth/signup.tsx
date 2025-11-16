import HeaderComponent from '@/components/HeaderComponent';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { apiFetch, saveToken } from "@/utils/apiClient";
import { saveData } from '@/utils/storage';

function Heading() {
  return (
    <View>
      <Text style={styles.heading}>SignUp</Text>
      <Text style={styles.subHeading}>Welcome 👋</Text>
    </View>
  );
}

export default function SignUp() {
  const router = useRouter();
  const [role, setRole] = useState('sub-admin'); // default role
  const [showDropdown, setShowDropdown] = useState(false);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    organizationName: '',
  });

  const handleSelect = (value) => {
    setRole(value);
    setShowDropdown(false);
  };

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSignup = async () => {
    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role,
        organizationName: form.organizationName,
      };

      console.log("Signup Payload:", payload);

      const res = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        alert(res.data?.message || "Signup failed");
        return;
      }

      // Save token
      if (res.data?.token) {
        await saveToken(res.data.token);
      }

      saveData("userInfo", res.data?.user);
      // Redirect to dashboard
      router.replace("/dashboard/page");

    } catch (err) {
      console.log("Signup error:", err);
    }
  };

  return (
    <LinearGradient colors={['#ffffff', '#ffffff']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <HeaderComponent HeaderTextComponent={<Heading />} />

        <View style={styles.formContainer}>
          <View style={styles.card}>

            {/* Role Selection */}
            <Text style={styles.label}>Signup As</Text>
            <TouchableOpacity
              style={styles.selectBox}
              onPress={() => setShowDropdown(true)}
            >
              <Text style={styles.selectText}>
                {role === 'admin' ? 'Admin' : 'Sub-Admin'}
              </Text>
            </TouchableOpacity>

            {/* Dropdown Modal */}
            <Modal
              visible={showDropdown}
              transparent
              animationType="fade"
              onRequestClose={() => setShowDropdown(false)}
            >
              <Pressable style={styles.overlay} onPress={() => setShowDropdown(false)}>
                <View style={styles.dropdown}>
                  <TouchableOpacity style={styles.option} onPress={() => handleSelect('sub-admin')}>
                    <Text style={styles.optionText}>Sub-Admin</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.option} onPress={() => handleSelect('admin')}>
                    <Text style={styles.optionText}>Admin</Text>
                  </TouchableOpacity>
                </View>
              </Pressable>
            </Modal>

            {/* Name */}
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              placeholderTextColor="#999"
              value={form.name}
              onChangeText={(v) => handleChange('name', v)}
            />

            {/* Phone */}
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter phone number"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              value={form.phone}
              onChangeText={(v) => handleChange('phone', v)}
            />

            {/* Organization Name */}
            <Text style={styles.label}>Organization Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter organization name"
              placeholderTextColor="#999"
              value={form.organizationName}
              onChangeText={(v) => handleChange('organizationName', v)}
            />

            {/* Email */}
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#999"
              keyboardType="email-address"
              value={form.email}
              onChangeText={(v) => handleChange('email', v)}
            />

            {/* Password */}
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#999"
              secureTextEntry
              value={form.password}
              onChangeText={(v) => handleChange('password', v)}
            />

            {/* Signup Button */}
            <TouchableOpacity style={styles.button} onPress={handleSignup}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.replace("/auth/login")}>
              <Text style={styles.footerText}>
                Already have an account? <Text style={styles.linkText}>Login</Text>
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </ScrollView>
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
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 25,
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
