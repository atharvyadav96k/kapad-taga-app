import HeaderComponent from "@/components/HeaderComponent";
import { apiFetch } from "@/utils/apiClient";
import { loadAndSyncBills, loadAndSyncParties } from "@/utils/loadDataAndSave";
import { getData, saveData } from "@/utils/storage";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function BillDetailsPage() {
  const { billId } = useLocalSearchParams();

  const [bill, setBill] = useState<any>(null);
  const [partyName, setPartyName] = useState<string>("");
  const [parties, setParties] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filteredParties, setFilteredParties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);

  // ------------------ LOAD DATA LOCALLY ------------------
  const loadBill = async () => {
    await loadAndSyncBills();
    const allBills = (await getData("bills")) || [];
    const allParties = (await getData("parties")) || [];

    const foundBill = allBills.find((b: any) => b._id === billId);
    setParties(allParties);
    setFilteredParties(allParties);

    if (foundBill) {
      setBill(foundBill);

      const foundParty = allParties.find((p: any) => p._id === foundBill.party);
      setPartyName(foundParty ? foundParty.name : "Unknown Party");
    }

    setLoading(false);
  };
  useEffect(() => {
    loadBill();
  }, []);
  // refersh parties 
  const refreshPartys = async () => {
    await loadAndSyncParties();
    await loadBill();

  }
  // ----------------- refresh bill----------------
  const refreshBill = async () =>{
    await loadAndSyncBills();
    await loadBill();
  }
  // ------------------ CHANGE PARTY API CALL ------------------
  const changeParty = async (newPartyId: string, newPartyName: string) => {
    try {
      const res = await apiFetch(`/api/bills/${billId}/party`, {
        method: "PUT",
        body: JSON.stringify({ party: newPartyId }),
      });

      if (!res.ok) {
        alert("Failed to update party");
        return;
      }

      // UPDATE LOCAL BILL DATA
      const allBills = (await getData("bills")) || [];
      const updated = allBills.map((b: any) =>
        b._id === billId ? { ...b, party: newPartyId } : b
      );

      await saveData("bills", updated);

      setBill({ ...bill, party: newPartyId });
      setPartyName(newPartyName);

      setModalVisible(false);

      alert("Party updated successfully!");
    } catch (error) {
      console.log("Error:", error);
    }
  };

  // ------------------ SEARCH FILTER ------------------
  const handleSearch = (text: string) => {
    setSearch(text);
    const filtered = parties.filter((p) =>
      p.name.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredParties(filtered);
  };

  // ------------------ LOADING UI ------------------
  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );

  if (!bill)
    return (
      <View style={styles.center}>
        <Text>Bill not found</Text>
      </View>
    );

  // ------------------ CALCULATE TOTALS ------------------
  const productTotals = bill.products.map((p: any) => {
    let totalSize = 0;
    let totalCount = 0;

    p.sizes.forEach((s: any) => {
      totalSize += Number(s.size);
      totalCount += Number(s.count);
    });

    return {
      ...p,
      totalSize,
      totalCount,
    };
  });

  const grandTotalSize = productTotals.reduce((a: number, b: any) => a + b.totalSize, 0);
  const grandTotalCount = productTotals.reduce((a: number, b: any) => a + b.totalCount, 0);

  return (
    <View style={{ flex: 1, backgroundColor: "#f6f6f6" }}>
      <HeaderComponent
        HeaderTextComponent={<Text style={styles.headerText}>Bill Details</Text>}
      />

      <ScrollView contentContainerStyle={styles.container}>
        {/* BILL INFO */}
        <View style={styles.billBox}>
          <Text style={styles.label}>Date: {bill.date?.split("T")[0]}</Text>
          <Text style={styles.label}>Chalan No: {bill.chalanNo}</Text>
          <Text style={styles.label}>Bale No: {bill.baleNo}</Text>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={[styles.label, { flex: 1 }]}>Party: {partyName}</Text>

            <TouchableOpacity
              style={styles.changeBtn}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.changeBtnText}>Change</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Bill ID: {bill._id}</Text>
        </View>
        <TouchableOpacity
          style={{
            backgroundColor: "#4F46E5",
            paddingVertical: 8,
            paddingHorizontal: 14,
            borderRadius: 10,
            alignSelf: "flex-end",
            marginBottom: 10,
          }}
          onPress={refreshBill}   // ← clean function call
        >
          <Text style={{ color: "white", fontWeight: "700" }}>Refresh</Text>
        </TouchableOpacity>
        {/* PRODUCT TABLE */}
        <View style={styles.tableContainer}>
          <View style={[styles.tableRow, styles.headerRow]}>
            <Text style={[styles.cell, styles.headerCell, { flex: 1.5 }]}>
              Product
            </Text>
            <Text style={[styles.cell, styles.headerCell]}>Size</Text>
            <Text style={[styles.cell, styles.headerCell]}>Count</Text>
            <Text style={[styles.cell, styles.headerCell]}>Total</Text>
          </View>

          {productTotals.map((product: any) => (
            <View key={product._id}>
              <View style={styles.tableRow}>
                <Text style={[styles.cell, { flex: 1.5 }]}>{product.product_name}</Text>
                <Text style={styles.cell}>{product.totalSize}</Text>
                <Text style={styles.cell}>{product.totalCount}</Text>
                <Text style={styles.cell}>{product.totalSize + product.totalCount}</Text>
              </View>

              {product.sizes.map((s: any, idx: number) => (
                <View key={idx} style={[styles.tableRow, { backgroundColor: "#fafafa" }]}>
                  <Text style={[styles.cell, { flex: 1.5 }]}></Text>
                  <Text style={styles.cell}>{s.size}</Text>
                  <Text style={styles.cell}>{s.count}</Text>
                  <Text style={styles.cell}>{Number(s.size) + Number(s.count)}</Text>
                </View>
              ))}
            </View>
          ))}

          <View style={[styles.tableRow, styles.headerRow]}>
            <Text style={[styles.cell, styles.headerCell, { flex: 1.5 }]}>Total</Text>
            <Text style={[styles.cell, styles.headerCell]}>{grandTotalSize}</Text>
            <Text style={[styles.cell, styles.headerCell]}>{grandTotalCount}</Text>
            <Text style={[styles.cell, styles.headerCell]}>
              {grandTotalSize + grandTotalCount}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* ------------------ PARTY SELECTION MODAL ------------------ */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Select Party</Text>

            {/* 🔥 REFRESH BUTTON ADDED HERE */}
            <TouchableOpacity
              style={{
                backgroundColor: "#4F46E5",
                paddingVertical: 8,
                paddingHorizontal: 14,
                borderRadius: 10,
                alignSelf: "flex-end",
                marginBottom: 10,
              }}
              onPress={() => {
                // you will add logic here
                refreshPartys();
              }}
            >
              <Text style={{ color: "white", fontWeight: "700" }}>Refresh</Text>
            </TouchableOpacity>

            <TextInput
              placeholder="Search party..."
              style={styles.searchBox}
              value={search}
              onChangeText={handleSearch}
            />

            <FlatList
              data={filteredParties}
              keyExtractor={(item) => item._id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.partyItem}
                  onPress={() => changeParty(item._id, item.name)}
                >
                  <Text style={styles.partyName}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={{ color: "white", fontSize: 16 }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  headerText: {
    fontSize: 22,
    fontWeight: "700",
    color: "white",
    textAlign: "center",
  },
  container: { padding: 20 },

  billBox: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    elevation: 4,
  },
  label: { fontSize: 15, color: "#333", marginVertical: 3 },

  changeBtn: {
    backgroundColor: "#4F46E5",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  changeBtnText: { color: "white", fontWeight: "700" },

  tableContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    elevation: 3,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  headerRow: { backgroundColor: "#EAE9FE" },
  cell: { flex: 1, textAlign: "center", fontSize: 14, color: "#333" },
  headerCell: { fontWeight: "700", color: "#4F46E5" },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  modalBox: {
    backgroundColor: "white",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
  },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
  searchBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  partyItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  partyName: { fontSize: 16 },
  closeBtn: {
    marginTop: 10,
    backgroundColor: "red",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
});
