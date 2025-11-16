import HeaderComponent from '@/components/HeaderComponent';
import { apiFetch } from '@/utils/apiClient';
import { getData, saveData } from '@/utils/storage';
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

import { loadAndSyncInverntory } from "@/utils/loadDataAndSave";

export default function InventoryMaster() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal states
  const [modalVisible, setModalVisible] = useState(false);
  const [productName, setProductName] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // -------------------------------------------------------------
  // 🔄 Sync Products from API (your existing code)
  // -------------------------------------------------------------
  useEffect(() => {
    const syncProducts = async () => {
      try {
        setLoading(true);
        await loadAndSyncInverntory();
        const localProducts = await getData("products");

        if (localProducts) {
          setProducts(localProducts);
          setFiltered(localProducts);
        }
      } catch (e) {
        console.log("Sync Error:", e);
      } finally {
        setLoading(false);
      }
    };

    syncProducts();
  }, []);

  // -------------------------------------------------------------
  // 🔍 SEARCH
  // -------------------------------------------------------------
  useEffect(() => {
    if (!search.trim()) {
      setFiltered(products);
      return;
    }

    const s = search.toLowerCase();
    const filt = products.filter((p) => p.name.toLowerCase().includes(s));
    setFiltered(filt);
  }, [search, products]);

  // -------------------------------------------------------------
  // ➕ ADD PRODUCT
  // -------------------------------------------------------------
  const handleAddProduct = async () => {
    if (!productName.trim()) {
      Alert.alert("Error", "Product name required");
      return;
    }

    const res = await apiFetch("/api/products", {
      method: "POST",
      body: JSON.stringify({ name: productName }),
    });

    if (res.ok) {
      const newProduct = res.data.product;

      const updated = [newProduct, ...products];
      setProducts(updated);
      setFiltered(updated);
      await saveData("products", updated);

      setProductName("");
      setModalVisible(false);
    } else {
      Alert.alert("Error", "Failed to create product");
    }
  };

  // -------------------------------------------------------------
  // ✏ UPDATE PRODUCT
  // -------------------------------------------------------------
  const handleUpdateProduct = async () => {
    if (!productName.trim()) {
      Alert.alert("Error", "Product name required");
      return;
    }

    const res = await apiFetch(`/api/products/${selectedProduct._id}`, {
      method: "PUT",
      body: JSON.stringify({ name: productName }),
    });

    if (res.ok) {
      const updatedItem = res.data.product;

      const updated = products.map((p) =>
        p._id === updatedItem._id ? updatedItem : p
      );

      await saveData("products", updated);
      setProducts(updated);
      setFiltered(updated);

      setModalVisible(false);
      setSelectedProduct(null);
      setProductName("");
    } else {
      Alert.alert("Error", "Update failed");
    }
  };

  // -------------------------------------------------------------
  // ❌ DELETE PRODUCT
  // -------------------------------------------------------------
  const handleDeleteProduct = async () => {
    Alert.alert("Delete", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const res = await apiFetch(`/api/products/${selectedProduct._id}`, {
            method: "DELETE",
          });

          if (res.ok) {
            const updated = products.filter((p) => p._id !== selectedProduct._id);

            await saveData("products", updated);
            setProducts(updated);
            setFiltered(updated);
            setModalVisible(false);
            setSelectedProduct(null);
          }
        },
      },
    ]);
  };

  // -------------------------------------------------------------
  // 📌 OPEN MODAL (Add or Edit)
  // -------------------------------------------------------------
  const openAddModal = () => {
    setSelectedProduct(null);
    setProductName("");
    setModalVisible(true);
  };

  const openEditModal = (item) => {
    setSelectedProduct(item);
    setProductName(item.name);
    setModalVisible(true);
  };

  // -------------------------------------------------------------
  // UI START
  // -------------------------------------------------------------
  return (
    <View style={styles.main}>
      <HeaderComponent
        HeaderTextComponent={<Text style={styles.headerText}>Inventory Master</Text>}
      />

      {/* SEARCH */}
      <TextInput
        placeholder="Search product by name..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      {/* PRODUCT LIST */}
      <View style={styles.container}>
        {loading && products.length === 0 ? (
          <ActivityIndicator size="large" style={{ marginTop: 50 }} />
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => openEditModal(item)}>
                <View style={styles.card}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.date}>
                    Updated: {new Date(item.updatedAt).toLocaleString()}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        )}
      </View>

      {/* FLOATING ADD BUTTON */}
      <TouchableOpacity style={styles.fab} onPress={openAddModal}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* ADD / UPDATE MODAL */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {selectedProduct ? "Update Product" : "Add Product"}
            </Text>

            <TextInput
              placeholder="Product name"
              value={productName}
              onChangeText={setProductName}
              style={styles.modalInput}
            />

            {/* SAVE BUTTON */}
            <TouchableOpacity
              style={styles.saveBtn}
              onPress={selectedProduct ? handleUpdateProduct : handleAddProduct}
            >
              <Text style={styles.saveText}>
                {selectedProduct ? "Update" : "Add"}
              </Text>
            </TouchableOpacity>

            {/* DELETE BUTTON (Only for update mode) */}
            {selectedProduct && (
              <TouchableOpacity style={styles.deleteBtn} onPress={handleDeleteProduct}>
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            )}

            {/* CANCEL */}
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: '#f6f6f6' },
  headerText: { fontSize: 22, fontWeight: '700', color: 'white', textAlign: 'center' },
  search: {
    backgroundColor: 'white',
    marginHorizontal: 10,
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    fontSize: 16,
    elevation: 2,
  },
  container: { flex: 1, padding: 10 },
  card: {
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  itemName: { fontSize: 18, fontWeight: '600' },
  date: { fontSize: 12, color: '#777', marginTop: 5 },

  // Floating Button
  fab: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    backgroundColor: '#007bff',
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  fabText: { fontSize: 32, color: 'white', marginTop: -4 },

  // Modal
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
  },
  modalBox: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalInput: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 8,
    fontSize: 16,
  },
  saveBtn: {
    marginTop: 15,
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
  },
  saveText: { color: 'white', textAlign: 'center', fontSize: 16 },
  deleteBtn: {
    marginTop: 10,
    backgroundColor: 'red',
    padding: 12,
    borderRadius: 8,
  },
  deleteText: { color: 'white', textAlign: 'center', fontSize: 16 },
  cancelText: {
    marginTop: 15,
    textAlign: 'center',
    color: '#007bff',
    fontSize: 16,
  },
});
