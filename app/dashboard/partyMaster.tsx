import HeaderComponent from '@/components/HeaderComponent';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PartyMaster() {
  // ✅ Header text component
  function HeaderText() {
    return <Text style={styles.headerText}>Party Master</Text>;
  }

  return (
    <View style={styles.main}>
      {/* 🧭 Header */}
      <HeaderComponent HeaderTextComponent={<HeaderText />} />

      {/* 🧩 Page content */}
      <View style={styles.container}>
        <Text style={styles.placeholderText}>Your content goes here...</Text>
      </View>

      {/* ➕ Floating Add Button (UI only) */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: '#f6f6f6',
  },
  headerText: {
    fontSize: 22,
    fontWeight: '700',
    color: 'white',
    textAlign: 'center',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#4F46E5',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
});
