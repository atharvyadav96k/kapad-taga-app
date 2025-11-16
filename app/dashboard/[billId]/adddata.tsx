import HeaderComponent from "@/components/HeaderComponent";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { apiFetch } from "@/utils/apiClient";
import { loadAndSyncInverntory } from "@/utils/loadDataAndSave";
import { getData } from "@/utils/storage";
import { useLocalSearchParams } from "expo-router";

interface Product {
  _id: string;
  name: string;
}

interface Taga {
  size: number;
  tagaCount: number;
  remark: string;
}

export default function AddProduct() {
  const { billId } = useLocalSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const [size, setSize] = useState("");
  const [tagaCount, setTagaCount] = useState("");
  const [remark, setRemark] = useState("");
  const [tagas, setTagas] = useState<Taga[]>([]);

  // -------------------------------------------------------------
  // 🚀 FETCH PRODUCTS FROM LOCAL STORAGE
  // -------------------------------------------------------------
  const loadProducts = async () => {
    const res = await getData("products");
    if (!res) {
      Alert.alert("Error", "No product data found in storage");
      return;
    }
    setProducts(res);
    setFilteredProducts(res);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // -------------------------------------------------------------
  // 🔄 REFRESH BUTTON FUNCTION (You will add your logic)
  // -------------------------------------------------------------
  const refreshProducts = async () => {
    await loadAndSyncInverntory();
    await loadProducts();
  };

  // 🔍 Search filter
  useEffect(() => {
    setFilteredProducts(
      products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, products]);

  // -------------------------------------------------------------
  // ➕ Add taga
  // -------------------------------------------------------------
  const addTag = () => {
    if (!size || !tagaCount) {
      Alert.alert("Error", "Enter size & count");
      return;
    }

    setTagas([
      ...tagas,
      { size: parseFloat(size), tagaCount: parseInt(tagaCount), remark },
    ]);

    setSize("");
    setTagaCount("");
    setRemark("");
  };

  const removeTag = (index: number) => {
    const temp = [...tagas];
    temp.splice(index, 1);
    setTagas(temp);
  };

  // -------------------------------------------------------------
  // 💾 Submit
  // -------------------------------------------------------------
  const handleSubmit = async () => {
    if (!selectedProduct)
      return Alert.alert("Error", "Select a product");

    if (tagas.length === 0)
      return Alert.alert("Error", "Add at least one tag");

    try {
      // Loop through each taga and send request one-by-one
      for (const t of tagas) {
        const body = {
          product_name: selectedProduct.name,
          product_id: selectedProduct._id,
          sizes: {
            size: t.size,
            count: t.tagaCount,
          },
          remark: t.remark,
        };

        const res = await apiFetch(`/api/bills/${billId}/product`, {
          method: "POST",
          body: JSON.stringify(body),
        });

        if (!res.ok) {
          throw new Error(res.data?.message || "Failed to add a tag");
        }
      }

      Alert.alert("Success", "All product sizes added successfully!");

      // Reset after all API requests succeed
      setSelectedProduct(null);
      setTagas([]);
      setSearch("");
      setSize("");
      setTagaCount("");
      setRemark("");

    } catch (error: any) {
      Alert.alert("Error", error.message || "Something went wrong");
    }
  };


  function HeaderText() {
    return <Text style={styles.headerText}>Add Product</Text>;
  }

  // -------------------------------------------------------------
  // UI START
  // -------------------------------------------------------------
  return (
    <View style={{ flex: 1, backgroundColor: "#f6f6f6" }}>
      <HeaderComponent HeaderTextComponent={<HeaderText />} />

      <ScrollView contentContainerStyle={styles.container}>
        {/* Product Selection */}
        <View style={styles.card}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={styles.label}>Select Product</Text>

            {/* 🔄 Refresh Button */}
            <TouchableOpacity onPress={refreshProducts}>
              <Ionicons name="refresh" size={22} color="#4F46E5" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.input}
            onPress={() => setIsModalVisible(true)}
          >
            <Text style={{ color: selectedProduct ? "#000" : "#888" }}>
              {selectedProduct ? selectedProduct.name : "Tap to select product"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* PRODUCT MODAL */}
        <Modal visible={isModalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Select Product</Text>

              <TextInput
                placeholder="Search..."
                value={search}
                onChangeText={setSearch}
                style={styles.input}
              />

              <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.productItem}
                    onPress={() => {
                      setSelectedProduct(item);
                      setIsModalVisible(false);
                    }}
                  >
                    <Text style={styles.productText}>{item.name}</Text>
                  </TouchableOpacity>
                )}
              />

              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setIsModalVisible(false)}
              >
                <Ionicons name="close" size={18} color="#fff" />
                <Text style={styles.closeBtnText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Add taga */}
        <View style={styles.card}>
          <Text style={styles.label}>Add Taga Details</Text>

          <TextInput
            placeholder="Size"
            keyboardType="numeric"
            value={size}
            onChangeText={setSize}
            style={styles.input}
          />
          <TextInput
            placeholder="Count"
            keyboardType="numeric"
            value={tagaCount}
            onChangeText={setTagaCount}
            style={styles.input}
          />
          <TextInput
            placeholder="Remark (optional)"
            value={remark}
            onChangeText={setRemark}
            style={[styles.input, { height: 70 }]}
            multiline
          />

          <TouchableOpacity style={styles.addBtn} onPress={addTag}>
            <Ionicons name="add-circle-outline" size={20} color="#fff" />
            <Text style={styles.addBtnText}>Add Tag</Text>
          </TouchableOpacity>
        </View>

        {/* Tag list */}
        {tagas.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.label}>Tags Added</Text>

            {tagas.map((t, i) => (
              <View key={i} style={styles.tagCard}>
                <View style={{ flex: 1 }}>
                  <Text>Size: {t.size} | Count: {t.tagaCount}</Text>
                  <Text>Remark: {t.remark || "-"}</Text>
                </View>
                <TouchableOpacity onPress={() => removeTag(i)}>
                  <Ionicons name="trash-outline" size={22} color="red" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Ionicons name="send-outline" size={20} color="#fff" />
          <Text style={styles.submitBtnText}>Save Product</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerText: {
    fontSize: 22,
    fontWeight: "700",
    color: "white",
    textAlign: "center",
  },
  container: { padding: 20, paddingBottom: 80 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  label: { fontSize: 16, fontWeight: "700", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    fontSize: 15,
  },
  productItem: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 8,
  },
  productText: { fontSize: 16 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    maxHeight: "80%",
  },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
  closeBtn: {
    backgroundColor: "#e74c3c",
    paddingVertical: 10,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  closeBtnText: { color: "#fff", marginLeft: 5 },
  addBtn: {
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
  },
  addBtnText: { color: "#fff", marginLeft: 8 },
  tagCard: {
    backgroundColor: "#f4f4ff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  submitBtn: {
    backgroundColor: "green",
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
  },
  submitBtnText: { color: "#fff", fontWeight: "700", marginLeft: 8 },
});
