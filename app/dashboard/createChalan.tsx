import HeaderComponent from '@/components/HeaderComponent';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CreateChalan() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f6f6f6' }}>
      <HeaderComponent HeaderTextComponent={<Text style={styles.welcome}>Create Chalan</Text>} />
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity style={styles.selectBox}>
          <Text style={styles.selectText}>Select Party Name</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.selectBox}>
          <Text style={styles.selectText}>Date: --/--/----</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.createButton}>
          <Text style={styles.createText}>Create Chalan</Text>
        </TouchableOpacity>

        <View style={styles.dataBox}>
          <Text style={styles.dataTitle}>All Chalans</Text>
          <View style={styles.chalanCard}>
            <Text style={styles.dataText}>
              <Text style={styles.bold}>Chalan:</Text> CH-001
            </Text>
            <Text style={styles.dataText}>
              <Text style={styles.bold}>Party ID:</Text> P001
            </Text>
            <Text style={styles.dataText}>
              <Text style={styles.bold}>Bale:</Text> B-123
            </Text>
            <Text style={styles.dataText}>
              <Text style={styles.bold}>Date:</Text> 12/11/2025
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  welcome: {
    fontSize: 22,
    fontWeight: '700',
    color: 'white',
    textAlign: 'center',
  },
  container: {
    padding: 20,
  },
  selectBox: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 14,
    elevation: 3,
    marginBottom: 15,
  },
  selectText: {
    fontSize: 16,
    color: '#444',
  },
  createButton: {
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
    elevation: 5,
  },
  createText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
  dataBox: {
    marginTop: 25,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 18,
    elevation: 3,
  },
  dataTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  chalanCard: {
    marginBottom: 12,
    borderBottomWidth: 0.5,
    borderColor: '#ddd',
    paddingBottom: 8,
  },
  dataText: {
    fontSize: 15,
    color: '#444',
  },
  bold: {
    fontWeight: '600',
  },
});
