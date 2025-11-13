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

interface Product {
  id: string;
  name: string;
}

interface Taga {
  size: number;
  tagaCount: number;
  remark: string;
}

export default function AddProduct() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const [size, setSize] = useState("");
  const [tagaCount, setTagaCount] = useState("");
  const [remark, setRemark] = useState("");
  const [tagas, setTagas] = useState<Taga[]>([]);

  useEffect(() => {
    const dummyProducts = [
      { id: "1", name: "Cotton Fabric" },
      { id: "2", name: "Polyester Yarn" },
      { id: "3", name: "Silk Thread" },
      { id: "4", name: "Denim Material" },
      { id: "5", name: "Linen Roll" },
    ];
    setProducts(dummyProducts);
    setFilteredProducts(dummyProducts);
  }, []);

  useEffect(() => {
    setFilteredProducts(
      products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, products]);

  const addTag = () => {
    if (!size || !tagaCount) {
      Alert.alert("Error", "Please enter size and taga count");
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
    const updated = [...tagas];
    updated.splice(index, 1);
    setTagas(updated);
  };

  const handleSubmit = () => {
    if (!selectedProduct || tagas.length === 0) {
      Alert.alert("Error", "Select a product and add at least one tag");
      return;
    }

    Alert.alert("Success", "Tags saved successfully!");
    setSelectedProduct(null);
    setTagas([]);
    setSearch("");
  };

  function HeaderText() {
    return (
      <View>
        <Text style={styles.headerText}>Add Product</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f6f6f6" }}>
      <HeaderComponent HeaderTextComponent={<HeaderText />} />

      <ScrollView contentContainerStyle={styles.container}>
        {/* Product Selection */}
        <View style={styles.card}>
          <Text style={styles.label}>Select Product</Text>

          <TouchableOpacity
            style={styles.input}
            onPress={() => setIsModalVisible(true)}
          >
            <Text style={{ color: selectedProduct ? "#000" : "#888" }}>
              {selectedProduct ? selectedProduct.name : "Tap to select product"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Product Selection Modal */}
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
                keyExtractor={(item) => item.id}
                style={{ marginBottom: 10 }}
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

        {/* Add Tag Section */}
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
            placeholder="Taga Count"
            keyboardType="numeric"
            value={tagaCount}
            onChangeText={setTagaCount}
            style={styles.input}
          />
          <TextInput
            placeholder="Remark (optional)"
            value={remark}
            onChangeText={setRemark}
            style={[styles.input, { height: 70, textAlignVertical: "top" }]}
            multiline
          />
          <TouchableOpacity style={styles.addBtn} onPress={addTag}>
            <Ionicons name="add-circle-outline" size={20} color="#fff" />
            <Text style={styles.addBtnText}>Add Tag</Text>
          </TouchableOpacity>
        </View>

        {/* Tags Added */}
        {tagas.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.label}>Tags Added</Text>
            {tagas.map((t, idx) => (
              <View key={idx} style={styles.tagCard}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.tagText}>
                    Size: {t.size} | Count: {t.tagaCount}
                  </Text>
                  <Text
                    style={styles.remarkText}
                    numberOfLines={3}
                    ellipsizeMode="tail"
                  >
                    Remark: {t.remark?.trim() || "-"}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => removeTag(idx)}>
                  <Ionicons name="trash-outline" size={22} color="red" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* Submit Button */}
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
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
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
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fafafa",
    marginBottom: 8,
  },
  productText: { fontSize: 15, color: "#333" },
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
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    textAlign: "center",
  },
  closeBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E74C3C",
    borderRadius: 10,
    paddingVertical: 10,
    marginTop: 10,
  },
  closeBtnText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },
  addBtn: {
    backgroundColor: "#4F46E5",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    paddingVertical: 12,
    marginTop: 8,
  },
  addBtnText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 5,
    fontSize: 15,
  },
  tagCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    backgroundColor: "#f5f5ff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    gap: 10,
  },
  tagText: { fontSize: 15, color: "#333", flexWrap: "wrap" },
  remarkText: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
    flexShrink: 1,
    flexWrap: "wrap",
  },
  submitBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1E8449",
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 10,
  },
  submitBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    marginLeft: 5,
  },
});
