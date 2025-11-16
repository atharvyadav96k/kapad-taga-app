import HeaderComponent from '@/components/HeaderComponent';
import { loadAndSyncBills } from "@/utils/loadDataAndSave";
import { getData } from '@/utils/storage';
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from '@react-native-community/datetimepicker';
import { router } from "expo-router";
import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function ChalanList() {
  const [bills, setBills] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");

  const [fromDate, setFromDate] = useState<Date | null>(null);
  const [toDate, setToDate] = useState<Date | null>(null);

  const [openPicker, setOpenPicker] = useState<"from" | "to" | null>(null);
  const [showFilterPopup, setShowFilterPopup] = useState(false);

  // ===========================
  // FETCH BILLS (LOCAL + API)
  // ===========================
  useEffect(() => {
    const getChalanList = async () => {
      try {
        await loadAndSyncBills();
        const existingBills = (await getData("bills")) || [];
        const lastUpdated = await getData("billLastUpdate");

        // setBills(existingBills);
        // setFiltered(existingBills);

        // const url =
        //   "/api/bills" +
        //   (lastUpdated ? `?updatedAfter=${encodeURIComponent(lastUpdated)}` : "");

        // const res = await apiFetch(url, { method: "GET" });
        // if (!res.ok) return Alert.alert("Failed to fetch bills");

        // const newBills = res.data?.bills || [];
        // const updatedAt = res.data?.lastUpdate || lastUpdated;

        // // Merge: new bills replace old ones
        // const allBills = [
        //   ...newBills,
        //   ...existingBills.filter(
        //     (oldBill: any) =>
        //       !newBills.some((newBill: any) => newBill._id === oldBill._id)
        //   ),
        // ];

        // await saveData("bills", allBills);
        // await saveData("billLastUpdate", updatedAt);

        setBills(existingBills);
        setFiltered(existingBills);
      } catch (err) {
        console.error("Error fetching bills:", err);
      }
    };

    getChalanList();
  }, []);

  // ===========================
  // QUICK FILTERS (YOUTUBE STYLE)
  // ===========================
  const applyQuickFilter = (type: string) => {
    const now = new Date();
    let from = null;
    let to = new Date();

    switch (type) {
      case "thisYear":
        from = new Date(now.getFullYear(), 0, 1);
        break;

      case "lastYear":
        from = new Date(now.getFullYear() - 1, 0, 1);
        to = new Date(now.getFullYear() - 1, 11, 31);
        break;

      case "all":
      case "remove":
        setFromDate(null);
        setToDate(null);
        return setShowFilterPopup(false);
    }

    setFromDate(from);
    setToDate(to);
    setShowFilterPopup(false);
  };

  // ===========================
  // FILTER BILL LIST
  // ===========================
  useEffect(() => {
    let temp = bills;

    // SEARCH
    if (searchText.trim() !== "") {
      const q = searchText.trim().toLowerCase();
      temp = temp.filter(b =>
        b.chalanNo?.toString().includes(q) ||
        b.baleNo?.toString().includes(q)
      );
    }

    // DATE RANGE
    if (fromDate || toDate) {
      temp = temp.filter(b => {
        if (!b.date) return false;
        const billDate = new Date(b.date);
        if (fromDate && billDate < fromDate) return false;
        if (toDate && billDate > toDate) return false;
        return true;
      });
    }

    setFiltered(temp);
  }, [searchText, fromDate, toDate, bills]);

  return (
    <View style={styles.main}>
      <HeaderComponent
        HeaderTextComponent={<Text style={styles.headerText}>Chalan List</Text>}
      />

      {/* FILTERS */}
      <View style={styles.filters}>

        <TextInput
          placeholder="Search Chalan or Bale No"
          style={styles.input}
          value={searchText}
          onChangeText={setSearchText}
        />

        {/* POPUP FILTER BUTTON */}
        <TouchableOpacity
          style={[styles.dateBtn, { justifyContent: "center" }]}
          onPress={() => setShowFilterPopup(true)}
        >
          <Ionicons name="filter" size={20} />
          <Text style={{ marginLeft: 8 }}>Filter</Text>
        </TouchableOpacity>

        {/* DATE PICKERS */}
        {openPicker && (
          <DateTimePicker
            value={new Date()}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={(event, date) => {
              if (date) {
                openPicker === "from" ? setFromDate(date) : setToDate(date);
              }
              setOpenPicker(null);
            }}
          />
        )}
      </View>

      {/* DATA LIST */}
      <View style={styles.container}>
        {filtered.length === 0 ? (
          <Text style={styles.emptyText}>No chalans found</Text>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.item}
                onPress={() =>
                  router.push(`/dashboard/${item._id}`)
                }
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Ionicons name="document-text-outline" size={22} color="black" />
                  <View style={{ marginLeft: 10 }}>
                    <Text style={styles.text}>Chalan No: {item.chalanNo}</Text>
                    <Text style={styles.text}>Bale No: {item.baleNo}</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={22} />
              </TouchableOpacity>
            )}
          />
        )}
      </View>

      {/* =========================== */}
      {/* YOUTUBE STYLE FILTER POPUP */}
      {/* =========================== */}
      {showFilterPopup && (
        <View style={styles.popupOverlay}>
          <View style={styles.popupBox}>
            <Text style={styles.popupTitle}>Filter by Date</Text>

            <TouchableOpacity
              style={styles.popupItem}
              onPress={() => applyQuickFilter("thisYear")}
            >
              <Text style={styles.popupText}>This Year</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.popupItem}
              onPress={() => applyQuickFilter("lastYear")}
            >
              <Text style={styles.popupText}>Last Year</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.popupItem}
              onPress={() => applyQuickFilter("all")}
            >
              <Text style={styles.popupText}>All Time</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.popupItem}
              onPress={() => {
                setOpenPicker("from");
                setShowFilterPopup(false);
              }}
            >
              <Text style={styles.popupText}>Custom Range</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.popupItem, { backgroundColor: "#ffdddd" }]}
              onPress={() => applyQuickFilter("remove")}
            >
              <Text style={[styles.popupText, { color: "red" }]}>Remove Filter</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setShowFilterPopup(false)}
            >
              <Text style={{ textAlign: "center" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: '#f6f6f6' },
  headerText: { fontSize: 22, fontWeight: '700', color: 'white', textAlign: 'center' },
  filters: { padding: 10 },
  input: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  dateBtn: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  container: { flex: 1, padding: 10 },
  emptyText: { textAlign: 'center', color: '#777', marginTop: 40 },
  item: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 3,
  },
  text: { fontSize: 16, color: '#333' },

  // Popup Styles
  popupOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 99,
  },
  popupBox: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
  },
  popupTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  popupItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  popupText: {
    fontSize: 16,
  },
  closeBtn: {
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#ddd",
  },
});
