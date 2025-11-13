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

function Heading() {
  return (
    <View>
      <Text style={styles.heading}>SignUp</Text>
      <Text style={styles.subHeading}>Welcome 👋</Text>
    </View>
  );
}

export default function Login() {
  const router = useRouter();
  const [role, setRole] = useState('user');
  const [showDropdown, setShowDropdown] = useState(false);

  const [form, setForm] = useState({
    name: '',
    number: '',
    email: '',
    password: '',
  });

  const handleSelect = (value) => {
    setRole(value);
    setShowDropdown(false);
  };

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleLogin = () => {
    console.log({ ...form, role });
    router.replace("/dashboard/page");
  };

  return (
    <LinearGradient colors={['#ffffffff', '#ffffffff']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <HeaderComponent HeaderTextComponent={<Heading />} />

        <View style={styles.formContainer}>
          <View style={styles.card}>
            {/* Role Dropdown */}
            <Text style={styles.label}>Login As</Text>
            <TouchableOpacity
              style={styles.selectBox}
              onPress={() => setShowDropdown(true)}
            >
              <Text style={styles.selectText}>
                {role === 'user' ? 'User' : 'Admin'}
              </Text>
            </TouchableOpacity>

            {/* Dropdown Modal */}
            <Modal
              visible={showDropdown}
              transparent
              animationType="fade"
              onRequestClose={() => setShowDropdown(false)}
            >
              <Pressable
                style={styles.overlay}
                onPress={() => setShowDropdown(false)}
              >
                <View style={styles.dropdown}>
                  <TouchableOpacity
                    style={styles.option}
                    onPress={() => handleSelect('user')}
                  >
                    <Text style={styles.optionText}>User</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.option}
                    onPress={() => handleSelect('admin')}
                  >
                    <Text style={styles.optionText}>Admin</Text>
                  </TouchableOpacity>
                </View>
              </Pressable>
            </Modal>

            {/* Common Fields */}
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              placeholderTextColor="#999"
              value={form.name}
              onChangeText={(v) => handleChange('name', v)}
            />

            {/* Admin-only Fields */}
            {role === 'admin' && (
              <>
                <Text style={styles.label}>Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your number"
                  placeholderTextColor="#999"
                  keyboardType="phone-pad"
                  value={form.number}
                  onChangeText={(v) => handleChange('number', v)}
                />

                <Text style={styles.label}>Role</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter admin role"
                  placeholderTextColor="#999"
                  value={form.role}
                  onChangeText={(v) => handleChange('role', v)}
                />
              </>
            )}

            {/* Common Fields */}
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#999"
              keyboardType="email-address"
              value={form.email}
              onChangeText={(v) => handleChange('email', v)}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#999"
              secureTextEntry
              value={form.password}
              onChangeText={(v) => handleChange('password', v)}
            />

            {/* Login Button */}
            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>
                {role === 'admin' ? 'Admin Login' : 'User Login'}
              </Text>
            </TouchableOpacity>

            {/* Bottom Text */}
            <TouchableOpacity onPress={() => { router.replace("/auth/login") }}>
              <Text style={styles.footerText}>
                Already have an account?{' '}
                <Text style={styles.linkText}>Login</Text>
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
