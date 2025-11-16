import HeaderComponent from '@/components/HeaderComponent';
import { apiFetch } from '@/utils/apiClient';
import { getData, saveData } from '@/utils/storage';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function PartyMaster() {
  const [parties, setParties] = useState([]);
  const [loading, setLoading] = useState(true);          // global sync loader
  const [actionLoading, setActionLoading] = useState(false); // for create/update/delete
  const [search, setSearch] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [editingParty, setEditingParty] = useState(null);
  const [partyName, setPartyName] = useState("");

  // -----------------------------------------------------------------------
  // SAFE AUTO SYNC
  // -----------------------------------------------------------------------
  useEffect(() => {
    const syncParties = async () => {
      try {
        setLoading(true);

        const localParties = (await getData("parties")) || [];
        const cleanLocal = localParties.filter((p) => p && p._id);
        setParties(cleanLocal);

        const lastSync = await getData("partiesLastSync");
        const query = lastSync ? `?lastSyncTime=${lastSync}` : "";

        const res = await apiFetch(`/api/parties${query}`, { method: "GET" });

        if (res?.data?.parties) {
          const serverParties = res.data.parties.filter((p) => p && p._id);

          let map = {};
          cleanLocal.forEach((p) => (map[p._id] = p));
          serverParties.forEach((p) => (map[p._id] = p));

          const merged = Object.values(map);

          await saveData("parties", merged);
          await saveData("partiesLastSync", res.data.lastSyncTime);

          setParties(merged);
        }
      } catch (e) {
        console.log("Sync Error:", e);
      } finally {
        setLoading(false);
      }
    };

    syncParties();
  }, []);

  // -----------------------------------------------------------------------
  // FILTER
  // -----------------------------------------------------------------------
  const filteredParties = parties.filter(
    (p) => p && p.name && p.name.toLowerCase().includes(search.toLowerCase())
  );

  // -----------------------------------------------------------------------
  // SAVE PARTY (CREATE OR UPDATE)
  // -----------------------------------------------------------------------
  const saveParty = async () => {
    if (!partyName.trim()) return Alert.alert("Error", "Name is required");

    try {
      setActionLoading(true);

      let response;

      if (editingParty) {
        // UPDATE
        response = await apiFetch(`/api/parties/${editingParty._id}`, {
          method: "PUT",
          body: JSON.stringify({ name: partyName }),
        });

        const updated = parties.map((p) =>
          p?._id === editingParty._id
            ? { ...p, name: partyName, updatedAt: new Date().toISOString() }
            : p
        );

        setParties(updated);
        await saveData("parties", updated);
      } else {
        // CREATE
        response = await apiFetch(`/api/parties`, {
          method: "POST",
          body: JSON.stringify({ name: partyName }),
        });

        const newParty = response.data.party;
        const updated = [...parties, newParty];

        setParties(updated);
        await saveData("parties", updated);
      }

      closeModal();
    } catch (err) {
      Alert.alert("Error", "Something went wrong");
      console.log(err);
    } finally {
      setActionLoading(false);
    }
  };

  // -----------------------------------------------------------------------
  // DELETE PARTY
  // -----------------------------------------------------------------------
  const deleteParty = (item) => {
    Alert.alert("Delete", `Delete ${item.name}?`, [
      { text: "Cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            setActionLoading(true);

            await apiFetch(`/api/parties/${item._id}`, { method: "DELETE" });

            const updated = parties.filter((p) => p && p._id !== item._id);
            setParties(updated);
            await saveData("parties", updated);
          } catch (e) {
            Alert.alert("Error", "Failed to delete");
          } finally {
            setActionLoading(false);
          }
        },
      },
    ]);
  };

  // -----------------------------------------------------------------------
  // MODAL HANDLERS
  // -----------------------------------------------------------------------
  const openAddModal = () => {
    setEditingParty(null);
    setPartyName("");
    setModalVisible(true);
  };

  const openEditModal = (item) => {
    setEditingParty(item);
    setPartyName(item.name);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setEditingParty(null);
    setPartyName("");
  };

  return (
    <View style={styles.main}>
      <HeaderComponent
        HeaderTextComponent={<Text style={styles.headerText}>Party Master</Text>}
      />

      <View style={styles.container}>
        <TextInput
          placeholder="Search party..."
          style={styles.search}
          value={search}
          onChangeText={setSearch}
        />

        {loading ? (
          <View style={{ marginTop: 50 }}>
            <ActivityIndicator size="large" />
            <Text style={{ textAlign: "center", marginTop: 10 }}>
              Syncing data...
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredParties}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) =>
              item ? (
                <TouchableOpacity
                  style={styles.card}
                  onPress={() => openEditModal(item)}
                  onLongPress={() => deleteParty(item)}
                >
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.date}>
                    Updated:{" "}
                    {item.updatedAt
                      ? new Date(item.updatedAt).toLocaleString()
                      : "N/A"}
                  </Text>
                </TouchableOpacity>
              ) : null
            }
          />
        )}

        {actionLoading && (
          <Text style={{ textAlign: "center", marginTop: 5, color: "#444" }}>
            Updating...
          </Text>
        )}
      </View>

      {/* ADD BUTTON */}
      <TouchableOpacity style={styles.fab} onPress={openAddModal}>
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>

      {/* MODAL */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalWrapper}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>
              {editingParty ? "Edit Party" : "Add Party"}
            </Text>

            <TextInput
              placeholder="Enter party name"
              value={partyName}
              onChangeText={setPartyName}
              style={styles.input}
            />

            <View style={styles.modalBtns}>
              <TouchableOpacity
                style={styles.btn}
                onPress={saveParty}
                disabled={actionLoading}
              >
                {actionLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.btnText}>Save</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, { backgroundColor: "#999" }]}
                onPress={closeModal}
                disabled={actionLoading}
              >
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// -----------------------------------------------------------------------
// STYLES
// -----------------------------------------------------------------------
const styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: '#f6f6f6' },
  headerText: {
    fontSize: 22, fontWeight: '700', color: 'white', textAlign: 'center'
  },
  container: { flex: 1, padding: 15 },
  search: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: 16,
    elevation: 2,
  },
  card: {
    padding: 15,
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  name: { fontSize: 18, fontWeight: "600" },
  date: { fontSize: 12, color: "#555", marginTop: 5 },

  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#4F46E5",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  modalWrapper: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20, fontWeight: "700", textAlign: "center", marginBottom: 15,
  },
  input: {
    backgroundColor: "#f2f2f2",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 16,
  },
  modalBtns: { flexDirection: "row", justifyContent: "space-between" },
  btn: {
    backgroundColor: "#4F46E5",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  btnText: { color: "white", fontWeight: "700", fontSize: 16 },
});
