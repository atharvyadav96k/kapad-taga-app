import HeaderComponent from "@/components/HeaderComponent";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Activity() {
  const [activities] = useState([
    { id: "1", name: "Created New Chalan", user: "Atharv Patil", date: "24 Oct 2025" },
    { id: "2", name: "Updated Party Info", user: "Rahul Desai", date: "23 Oct 2025" },
    { id: "3", name: "Added New Inventory", user: "Sneha Joshi", date: "22 Oct 2025" },
    { id: "4", name: "Deleted Chalan", user: "Vishal Pawar", date: "21 Oct 2025" },
    { id: "5", name: "Updated Bale Info", user: "Atharv Patil", date: "20 Oct 2025" },
  ]);

  function HeaderText() {
    return (
      <View style={styles.headerTextContainer}>
        <Text style={styles.headerText}>Activity</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <HeaderComponent HeaderTextComponent={<HeaderText />} />
      <View style={styles.body}>
        <FlatList
          data={activities}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.iconContainer}>
                <Ionicons name="time-outline" size={22} color="white" />
              </View>
              <View style={styles.infoContainer}>
                <Text style={styles.activityName}>{item.name}</Text>
                <Text style={styles.userName}>{item.user}</Text>
              </View>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F5FA",
  },
  headerTextContainer: {
    alignItems: "center",
  },
  headerText: {
    fontSize: 22,
    fontWeight: "700",
    color: "white",
  },
  body: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 18,
    padding: 15,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3,
  },
  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#7B5FDA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  infoContainer: {
    flex: 1,
  },
  activityName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2B2D42",
  },
  
  userName: {
    fontSize: 13,
    color: "#6C757D",
  },
  date: {
    fontSize: 12,
    color: "#495057",
  },
});
