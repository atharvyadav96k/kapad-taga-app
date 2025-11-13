import HeaderComponent from "@/components/HeaderComponent";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

export default function BillDetailsPage() {
  return (
    <View style={{ flex: 1, backgroundColor: "#f6f6f6" }}>
      <HeaderComponent
        HeaderTextComponent={<Text style={styles.headerText}>Bill Details</Text>}
      />

      <ScrollView contentContainerStyle={styles.container}>
        {/* Bill Info */}
        <View style={styles.billBox}>
          <Text style={styles.label}>Date: 2025-10-24</Text>
          <Text style={styles.label}>Chalan No: CH-205</Text>
          <Text style={styles.label}>Bale No: B-88</Text>
          <Text style={styles.label}>Bill No: BL-901</Text>
        </View>

        {/* Product List */}
        <View style={styles.tableContainer}>
          <View style={[styles.tableRow, styles.headerRow]}>
            <Text style={[styles.cell, styles.headerCell, { flex: 1.5 }]}>
              Product
            </Text>
            <Text style={[styles.cell, styles.headerCell]}>Size (m)</Text>
            <Text style={[styles.cell, styles.headerCell]}>Count</Text>
            <Text style={[styles.cell, styles.headerCell]}>Total</Text>
          </View>

          <View style={styles.tableRow}>
            <Text style={[styles.cell, { flex: 1.5 }]}>Cotton Fabric</Text>
            <Text style={styles.cell}>1.5</Text>
            <Text style={styles.cell}>20</Text>
            <Text style={styles.cell}>30.00</Text>
          </View>

          <View style={styles.tableRow}>
            <Text style={[styles.cell, { flex: 1.5 }]}></Text>
            <Text style={styles.cell}>2</Text>
            <Text style={styles.cell}>10</Text>
            <Text style={styles.cell}>20.00</Text>
          </View>

          <View style={styles.tableRow}>
            <Text style={[styles.cell, { flex: 1.5 }]}>Silk Roll</Text>
            <Text style={styles.cell}>1.2</Text>
            <Text style={styles.cell}>15</Text>
            <Text style={styles.cell}>18.00</Text>
          </View>

          <View style={[styles.tableRow, styles.headerRow]}>
            <Text style={[styles.cell, styles.headerCell, { flex: 1.5 }]}>
              Total
            </Text>
            <Text style={[styles.cell, styles.headerCell]}>4.7</Text>
            <Text style={[styles.cell, styles.headerCell]}>45</Text>
            <Text style={[styles.cell, styles.headerCell]}>68.00</Text>
          </View>
        </View>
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
  container: { padding: 20 },

  billBox: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 4,
  },
  label: { fontSize: 15, color: "#333", marginVertical: 3 },

  tableContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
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

  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    elevation: 6,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4F46E5",
  },
  inputGroup: { marginBottom: 15 },
  inputLabel: { color: "#444", fontSize: 14, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 5,
  },
  modalBtnText: { fontWeight: "600", fontSize: 16 },
});
