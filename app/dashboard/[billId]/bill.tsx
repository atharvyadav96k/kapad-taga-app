import HeaderComponent from "@/components/HeaderComponent";
import { getData } from "@/utils/storage";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function BillDetailsPage() {
  const { billId } = useLocalSearchParams(); // ✅ get ID from params
  const [bill, setBill] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBill = async () => {
      const allBills = (await getData("bills")) || [];

      const found = allBills.find((b: any) => b._id === billId);
      setBill(found || null);
      setLoading(false);
    };

    loadBill();
  }, []);

  if (loading)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );

  if (!bill)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Bill not found</Text>
      </View>
    );

  // ----------- CALCULATE TOTALS INCLUDING ALL SIZES ----------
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

  // ===========================================================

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
          <Text style={styles.label}>Bill ID: {bill._id}</Text>
        </View>

        {/* PRODUCTS TABLE */}
        <View style={styles.tableContainer}>
          <View style={[styles.tableRow, styles.headerRow]}>
            <Text style={[styles.cell, styles.headerCell, { flex: 1.5 }]}>Product</Text>
            <Text style={[styles.cell, styles.headerCell]}>Size</Text>
            <Text style={[styles.cell, styles.headerCell]}>Count</Text>
            <Text style={[styles.cell, styles.headerCell]}>Total</Text>
          </View>

          {productTotals.map((product: any) => (
            <View key={product._id}>
              {/* Main row */}
              <View style={styles.tableRow}>
                <Text style={[styles.cell, { flex: 1.5 }]}>{product.product_name}</Text>
                <Text style={styles.cell}>{product.totalSize}</Text>
                <Text style={styles.cell}>{product.totalCount}</Text>
                <Text style={styles.cell}>{product.totalSize + product.totalCount}</Text>
              </View>

              {/* Expand sizes */}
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

          {/* GRAND TOTAL */}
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
    elevation: 4,
  },
  label: { fontSize: 15, color: "#333", marginVertical: 3 },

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
});
