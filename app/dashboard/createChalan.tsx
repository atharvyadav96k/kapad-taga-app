import HeaderComponent from '@/components/HeaderComponent';
import { apiFetch } from '@/utils/apiClient';
import { getData } from '@/utils/storage';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function CreateChalan() {
  const [parties, setParties] = useState([]);
  const [filteredParties, setFilteredParties] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [partyModal, setPartyModal] = useState(false);
  const [selectedParty, setSelectedParty] = useState(null);

  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [chalanNo, setChalanNo] = useState("");
  const [baleNo, setBaleNo] = useState("");

  const [loading, setLoading] = useState(false);

  // ----------------------------------------------------------
  // Load Parties from Storage
  // ----------------------------------------------------------
  useEffect(() => {
    const loadParties = async () => {
      const store = await getData("parties");
      if (store) {
        setParties(store);
        setFilteredParties(store);
      }
    };
    loadParties();
  }, []);

  // ----------------------------------------------------------
  // SEARCH PARTY
  // ----------------------------------------------------------
  const handleSearch = (query) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setFilteredParties(parties);
      return;
    }

    const filtered = parties.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );

    setFilteredParties(filtered);
  };

  // ----------------------------------------------------------
  // CREATE CHALAN
  // ----------------------------------------------------------
  const createChalan = async () => {
    if (!selectedParty) return Alert.alert("Error", "Please select party name");

    try {
      setLoading(true);

      const body = {
        party: selectedParty._id,
        chalanNo: chalanNo || undefined,
        baleNo: baleNo || undefined,
        date: date,
        products: [],
      };

      await apiFetch(`/api/bills`, {
        method: "POST",
        body: JSON.stringify(body),
      });

      setLoading(false);

      Alert.alert("Success", "Chalan created successfully!");
      setChalanNo("");
      setBaleNo("");

    } catch (err) {
      setLoading(false);
      console.log("Create Chalan Error:", err);
      Alert.alert("Error", "Failed to create chalan");
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f6f6f6' }}>
      <HeaderComponent HeaderTextComponent={<Text style={styles.welcome}>Create Chalan</Text>} />

      <ScrollView contentContainerStyle={styles.container}>

        {/* PARTY SELECT */}
        <TouchableOpacity style={styles.selectBox} onPress={() => setPartyModal(true)}>
          <Text style={styles.selectText}>
            {selectedParty ? selectedParty.name : "Select Party Name"}
          </Text>
        </TouchableOpacity>

        {/* DATE */}
        <TouchableOpacity style={styles.selectBox}>
          <Text style={styles.selectText}>Date: {date}</Text>
        </TouchableOpacity>

        {/* CUSTOM CHALAN NO */}
        <TextInput
          placeholder="Custom Chalan No (optional)"
          style={styles.input}
          value={chalanNo}
          onChangeText={setChalanNo}
        />

        {/* CUSTOM BALE NO */}
        <TextInput
          placeholder="Custom Bale No (optional)"
          style={styles.input}
          value={baleNo}
          onChangeText={setBaleNo}
        />

        {/* CREATE BUTTON */}
        <TouchableOpacity style={styles.createButton} onPress={createChalan}>
          {loading ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            <Text style={styles.createText}>Create Chalan</Text>
          )}
        </TouchableOpacity>

      </ScrollView>

      {/* PARTY SELECT MODAL */}
      <Modal visible={partyModal} transparent animationType="fade">
        <View style={styles.modalWrapper}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Select Party</Text>

            {/* SEARCH BAR */}
            <TextInput
              style={styles.searchInput}
              placeholder="Search party..."
              value={searchQuery}
              onChangeText={handleSearch}
            />

            {/* PARTY LIST */}
            <ScrollView style={{ maxHeight: 320, marginTop: 10 }}>
              {filteredParties.map((p) => (
                <TouchableOpacity
                  key={p._id}
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedParty(p);
                    setPartyModal(false);
                    setSearchQuery("");
                    setFilteredParties(parties);
                  }}
                >
                  <Text style={styles.modalItemText}>{p.name}</Text>
                </TouchableOpacity>
              ))}

              {filteredParties.length === 0 && (
                <Text style={{ textAlign: "center", padding: 20, color: "#888" }}>
                  No parties found
                </Text>
              )}
            </ScrollView>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => {
                setPartyModal(false);
                setSearchQuery("");
                setFilteredParties(parties);
              }}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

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
  container: { padding: 20 },

  selectBox: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 14,
    elevation: 3,
    marginBottom: 15,
  },
  selectText: { fontSize: 16, color: '#444' },

  input: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    elevation: 3,
    marginBottom: 15,
    fontSize: 16,
  },

  createButton: {
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
    elevation: 5,
  },
  createText: { color: 'white', fontWeight: '700', fontSize: 16 },

  modalWrapper: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  modalBox: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
    textAlign: "center",
  },

  searchInput: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
  },

  modalItem: {
    padding: 15,
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    marginBottom: 10,
  },
  modalItemText: { fontSize: 16, fontWeight: "600" },

  closeBtn: {
    marginTop: 10,
    backgroundColor: "#4F46E5",
    padding: 12,
    borderRadius: 10,
  },
  closeText: { color: "white", textAlign: "center", fontWeight: "700" },
});
