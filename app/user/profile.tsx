import HeaderComponent from "@/components/HeaderComponent";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Profile() {
  const [user, setUser] = useState({
    name: "Atharv Patil",
    email: "atharv@example.com",
    subscriptionStart: "01-10-2025",
    subscriptionEnd: "01-10-2026",
    referralCode: "ATH12345",
    number: 8080072198,
    subUsers: [
      { id: "1", name: "Rahul Desai", role: "Sub Admin" },
      { id: "2", name: "Sneha Joshi", role: "User" },
      { id: "3", name: "Vishal Pawar", role: "User" },
    ],
  });

  function HeaderText() {
    return (
      <View style={styles.headerTextContainer}>
        <Text style={styles.headerText}>Profile</Text>
      </View>
    );
  }

  const renderHeader = () => (
    <View style={styles.content}>
      {/* User Info Card */}
      <View style={styles.infoCard}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <Text style={styles.email}>{user.number}</Text>
        <View style={styles.dateContainer}>
          <Text style={styles.dateText}>
            Start: <Text style={styles.bold}>{user.subscriptionStart}</Text>
          </Text>
          <Text style={styles.dateText}>
            End: <Text style={styles.bold}>{user.subscriptionEnd}</Text>
          </Text>
        </View>
        <Text style={styles.referral}>
          Referral Code: <Text style={styles.bold}>{user.referralCode}</Text>
        </Text>
      </View>

      {/* Section Title */}
      <Text style={styles.sectionTitle}>Sub Admin / User List</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <HeaderComponent HeaderTextComponent={<HeaderText />} />

      <FlatList
        data={user.subUsers}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <View style={styles.subUserCard}>
            <View>
              <Text style={styles.subUserName}>{item.name}</Text>
              <Text style={styles.subUserRole}>{item.role}</Text>
            </View>
            <TouchableOpacity style={styles.viewBtn}>
              <Ionicons name="eye" size={20} color="white" />
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
      />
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
    color: "white",
    fontSize: 22,
    fontWeight: "700",
  },
  content: {
    paddingVertical: 20,
  },
  infoCard: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2B2D42",
  },
  email: {
    fontSize: 15,
    color: "#6C757D",
    marginBottom: 8,
  },
  dateContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  dateText: {
    fontSize: 14,
    color: "#495057",
  },
  bold: {
    fontWeight: "600",
    color: "#1E88E5",
  },
  referral: {
    fontSize: 15,
    color: "#495057",
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    marginBottom: 10,
  },
  subUserCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 2,
  },
  subUserName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2B2D42",
  },
  subUserRole: {
    fontSize: 13,
    color: "#6C757D",
  },
  viewBtn: {
    backgroundColor: "#7B5FDA",
    padding: 10,
    borderRadius: 10,
  },
});
