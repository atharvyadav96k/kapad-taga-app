import HeaderComponent from "@/components/HeaderComponent";
import { apiFetch, removeToken } from "@/utils/apiClient";
import { getData, removeData, saveData } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { useRouter } from "expo-router";

import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Profile() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [pendingUsers, setPendingUsers] = useState<any[]>([]);
  const [approvedUsers, setApprovedUsers] = useState<any[]>([]);

  // -----------------------------------------------------
  // LOAD LOCAL USER INFO
  // -----------------------------------------------------
  async function loadProfile() {
    const storedUser = await getData("userInfo");
    if (!storedUser) return;

    setUser(storedUser);

    const approved =
      storedUser.organization?.subAdmins?.filter((u: any) => u.isApproved) || [];

    setApprovedUsers(approved);
  }

  useEffect(() => {
    loadProfile();
  }, []);

  // -----------------------------------------------------
  // LOGOUT
  // -----------------------------------------------------
  function logout() {
    removeToken();
    removeData("userInfo");
    removeData("products");
    removeData("productsLastSync");
    removeData("bills");
    removeData("billLastUpdate");
    removeData("parties");
    removeData("partiesLastSync");
    router.dismissAll();
    router.replace("/auth/login");
  }

  // -----------------------------------------------------
  // REFRESH PENDING SUB-ADMINS
  // -----------------------------------------------------
  const refreshPending = async () => {
    if (user?.role !== "admin") return;

    try {
      const res = await apiFetch("/api/admin/pending-subadmins", {
        method: "GET",
      });
      console.log(res.data?.subAdmins)
      setPendingUsers(res.data?.subAdmins || []);
    } catch (err) {
      console.log("Error loading pending:", err);
    }
  };

  // -----------------------------------------------------
  // APPROVE USER
  // -----------------------------------------------------
  const approveUser = async (id: string) => {
    try {
      const res = await apiFetch("/api/admin/approve-subadmin", {
        method: "POST",
        body: JSON.stringify(
          { subAdminId: id, action: "approve" }
        ),
      });
      console.log(res);
      Alert.alert("Success", "User Approved");

      const approvedUser = pendingUsers.find((u) => u._id === id);

      // 1. Remove from pending
      const updatedPending = pendingUsers.filter((u) => u._id !== id);
      setPendingUsers(updatedPending);

      // 2. Add into approved list
      const newApprovedList = [
        ...approvedUsers,
        { ...approvedUser, isApproved: true },
      ];
      setApprovedUsers(newApprovedList);

      // 3. Update local userInfo
      const updatedUserInfo = {
        ...user,
        organization: {
          ...user.organization,
          subAdmins: newApprovedList,
        },
      };

      setUser(updatedUserInfo);
      await saveData("userInfo", updatedUserInfo);
    } catch (err) {
      console.log("Approve error:", err);
      Alert.alert("Error approving user");
    }
  };

  // -----------------------------------------------------
  // REJECT / REMOVE USER (works for pending + approved)
  // -----------------------------------------------------
  const removeUser = async (id: string, type: "pending" | "approved") => {
    try {
      console.log(id)
      await apiFetch("/api/admin/approve-subadmin", {
        method: "POST",
        body: JSON.stringify(
          { subAdminId: id, action: "reject" }
        ),
      });

      Alert.alert("Removed", "User removed");

      let newPending = pendingUsers;
      let newApproved = approvedUsers;

      if (type === "pending") {
        newPending = pendingUsers.filter((u) => u._id !== id);
        setPendingUsers(newPending);
      } else {
        newApproved = approvedUsers.filter((u) => u._id !== id);
        setApprovedUsers(newApproved);
      }

      // Update local userInfo
      const updatedUserInfo = {
        ...user,
        organization: {
          ...user.organization,
          subAdmins: newApproved,
        },
      };

      setUser(updatedUserInfo);
      await saveData("userInfo", updatedUserInfo);
    } catch (err) {
      console.log("Remove error:", err);
    }
  };

  // -----------------------------------------------------
  // UI
  // -----------------------------------------------------
  if (!user) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <HeaderComponent
        HeaderTextComponent={
          <View style={styles.headerMain}>
            <Text style={styles.headerText}>{user.role}</Text>

            <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
              <Ionicons name="log-out-outline" size={22} color="white" />
            </TouchableOpacity>
          </View>
        }
      />

      <FlatList
        ListHeaderComponent={
          <>
            {/* USER INFO CARD */}
            <View style={styles.infoCard}>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.email}>{user.email}</Text>
              {user.phone && <Text style={styles.email}>{user.phone}</Text>}

              <Text style={styles.referral}>
                Organization:{" "}
                <Text style={styles.bold}>{user.organization?.name}</Text>

                {/* COPY BUTTON */}
                <TouchableOpacity
                  onPress={() => {
                    Clipboard.setStringAsync(user.organization?.name || "");
                    Alert.alert("Copied", "Organization name copied!");
                  }}
                  style={{ marginLeft: 8 }}
                >
                  <Ionicons name="copy-outline" size={18} color="#1E88E5" />
                </TouchableOpacity>
              </Text>

              <Text style={styles.referral}>
                Status:{" "}
                <Text style={styles.bold}>
                  {user.isApproved ? "Approved" : "Pending"}
                </Text>
              </Text>
            </View>

            {/* ADMIN SECTION */}
            {user.role === "admin" && (
              <>
                {/* HEADER WITH REFRESH */}
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Pending Sub-Admins</Text>

                  <TouchableOpacity
                    style={styles.refreshBtn}
                    onPress={refreshPending}
                  >
                    <Ionicons name="refresh" size={18} color="white" />
                  </TouchableOpacity>
                </View>

                {/* PENDING USERS */}
                {(pendingUsers || []).length === 0 ? (
                  <Text style={styles.noData}>No pending requests</Text>
                ) : (
                  pendingUsers.map((item) => (
                    <View key={item._id} style={styles.subUserCard}>
                      <Text style={styles.subUserName}>{item.name}</Text>
                      <Text style={styles.subUserRole}>{item.email}</Text>
                      <Text style={styles.subUserRole}>Phone: {item.phone}</Text>

                      <View style={styles.actionRow}>
                        <TouchableOpacity
                          style={[styles.actionBtn, { backgroundColor: "green" }]}
                          onPress={() => approveUser(item._id)}
                        >
                          <Text style={styles.actionText}>Approve</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[styles.actionBtn, { backgroundColor: "red" }]}
                          onPress={() => removeUser(item._id, "pending")}
                        >
                          <Text style={styles.actionText}>Remove</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))
                )}

                <Text style={styles.sectionTitle}>Approved Sub-Admins</Text>
              </>
            )}
          </>
        }
        data={user.role === "admin" ? approvedUsers : []}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.subUserCard}>
            <Text style={styles.subUserName}>{item.name}</Text>
            <Text style={styles.subUserRole}>{item.email}</Text>
            <Text style={styles.subUserRole}>Phone: {item.phone}</Text>
            <Text style={styles.subUserRole}>Status: Approved</Text>

            {/* REMOVE BUTTON */}
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: "red", marginTop: 10 }]}
              onPress={() => removeUser(item._id, "approved")}
            >
              <Text style={styles.actionText}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
      />
    </View>
  );
}

// -----------------------------------------------------
// STYLES
// -----------------------------------------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F5FA" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },

  headerMain: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: 10,
  },

  headerText: { color: "white", fontSize: 22, fontWeight: "700" },
  logoutBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 8,
    borderRadius: 10,
  },

  infoCard: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  name: { fontSize: 22, fontWeight: "700" },
  email: { fontSize: 15, color: "#6C757D", marginBottom: 8 },
  referral: { fontSize: 15, marginTop: 10 },
  bold: { fontWeight: "700", color: "#1E88E5" },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  refreshBtn: {
    backgroundColor: "#1E88E5",
    padding: 8,
    borderRadius: 8,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 10,
  },

  noData: {
    fontSize: 14,
    marginBottom: 10,
    color: "#6C757D",
  },

  subUserCard: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
  },

  subUserName: { fontSize: 16, fontWeight: "600" },
  subUserRole: { fontSize: 13, color: "#6C757D" },

  actionRow: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },
  actionBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  actionText: { color: "white", fontWeight: "700" },
});
