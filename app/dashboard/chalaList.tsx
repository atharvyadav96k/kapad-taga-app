import HeaderComponent from '@/components/HeaderComponent';
import { apiFetch } from '@/utils/apiClient';
import { getData, saveData } from '@/utils/storage';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';

export default function ChalanList() {
  const [bills, setBills] = useState<any[]>([]);

  useEffect(() => {
    const getChalanList = async () => {
      try {
        const existingBills = (await getData("bills")) || [];
        const lastUpdated = await getData("billLastUpdate");
        console.log("existing bills", existingBills);
        setBills(existingBills);
        const url =
          "/api/bills" +
          (lastUpdated ? `?updatedAfter=${encodeURIComponent(lastUpdated)}` : "");

        const res = await apiFetch(url, { method: "GET" });
        if (!res.ok) {
          Alert.alert("Failed to fetch bills");
          setBills(existingBills);
          return;
        }

        const newBills = res.data?.bills || [];
        const updatedAt = res.data?.lastUpdate || lastUpdated;
        console.log("new bills ", newBills)
        // ✅ Merge old + new bills
        const allBills = [
          ...newBills,
          ...existingBills.filter(
            (oldBill: any) =>
              !newBills.some((newBill: any) => newBill._id === oldBill._id)
          ),
        ];

        await saveData("bills", allBills);
        await saveData("billLastUpdate", updatedAt);

        setBills(allBills);
      } catch (err) {
        console.error("Error fetching bills:", err);
      }
    };

    getChalanList();
  }, []);

  return (
    <View style={styles.main}>
      <HeaderComponent
        HeaderTextComponent={<Text style={styles.headerText}>Chalan List</Text>}
      />

      <View style={styles.container}>
        {bills.length === 0 ? (
          <Text style={styles.emptyText}>No chalans found</Text>
        ) : (
          <FlatList
            data={bills}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={styles.text}>Chalan No: {item.chalanNo}</Text>
                <Text style={styles.text}>Bale No: {item.baleNo}</Text>
              </View>
            )}
          />
        )}
      </View>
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
    backgroundColor: '#f6f6f6',
    padding: 10,
  },
  item: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
  emptyText: {
    textAlign: 'center',
    color: '#777',
    marginTop: 40,
  },
});
