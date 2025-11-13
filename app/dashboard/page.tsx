import HeaderComponent from '@/components/HeaderComponent';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomePage() {
  const user = { name: "Atharv Sanjay Yadav", role: "Admin" };
  const router = useRouter();
  const [notificationModal, setNotificationModal] = useState(false);
  const [profileModal, setProfileModal] = useState(false);

  const HeaderContent = () => (
    <View style={styles.headerInner}>
      {/* Username and Role */}
      <View style={styles.userInfo}>
        <Text style={styles.welcome} numberOfLines={2} ellipsizeMode="tail">
          Welcome, {user.name}
        </Text>
        <Text style={styles.role}>{user.role}</Text>
      </View>

      {/* Icons */}
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {/* Notification Icon */}
        <TouchableOpacity
          style={styles.notificationBtn}
          onPress={() => setNotificationModal(true)}
        >
          <Ionicons name="notifications-outline" size={28} color="#fff" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>

        {/* Profile Icon */}
        <TouchableOpacity
          style={[styles.notificationBtn, { marginLeft: 15 }]}
          onPress={() => router.push("/user/profile")}
        >
          <Ionicons name="person-circle-outline" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const activities = [
    { id: 1, title: "Created Chalan #1023", person: "Atharv", date: "24 Oct 2025" },
    { id: 2, title: "Updated Inventory", person: "Rohan", date: "24 Oct 2025" },
    { id: 3, title: "Added Party", person: "Karan", date: "23 Oct 2025" },
    { id: 4, title: "Edited Entry", person: "Atharv", date: "22 Oct 2025" },
    { id: 5, title: "Viewed Chalan", person: "Priya", date: "21 Oct 2025" },
  ];

  return (
    <View style={styles.container}>
      <HeaderComponent
        backButtonShow={false}
        HeaderTextComponent={<HeaderContent />}
      />

      {/* Notification Modal */}
      <Modal
        transparent
        visible={notificationModal}
        animationType="fade"
        onRequestClose={() => setNotificationModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Notifications</Text>
            <Text style={styles.modalMessage}>You have new updates in your account!</Text>
            <TouchableOpacity
              onPress={() => setNotificationModal(false)}
              style={styles.modalButton}
            >
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Profile Modal */}
      <Modal
        transparent
        visible={profileModal}
        animationType="fade"
        onRequestClose={() => setProfileModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Profile</Text>
            <Text style={styles.modalMessage}>Name: {user.name}</Text>
            <Text style={styles.modalMessage}>Role: {user.role}</Text>
            <TouchableOpacity
              onPress={() => setProfileModal(false)}
              style={styles.modalButton}
            >
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Feature Options Grid */}
      <View style={styles.optionsContainer}>
        <TouchableOpacity
          onPress={() => router.push("/dashboard/createChalan")}
          style={styles.optionBox}>
          <View style={styles.iconBox}>
            <Ionicons name="create-outline" size={30} color="#fff" />
          </View>
          <Text style={styles.optionText}>Create Chalan</Text>
        </TouchableOpacity>
        <TouchableOpacity
            onPress={()=>router.push("/dashboard/chalaList")}
          style={styles.optionBox}>
          <View style={styles.iconBox}>
            <Ionicons name="list-outline" size={30} color="#fff" />
          </View>
          <Text style={styles.optionText}>Chalan List</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push("/dashboard/inventoryMaster")}
          style={styles.optionBox}>
          <View style={styles.iconBox}>
            <Ionicons name="cube-outline" size={30} color="#fff" />
          </View>
          <Text style={styles.optionText}>Inventory Master</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push("/dashboard/partyMaster")}
          style={styles.optionBox}>
          <View style={styles.iconBox}>
            <Ionicons name="people-outline" size={30} color="#fff" />
          </View>
          <Text style={styles.optionText}>Party Master</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push("/dashboard/12345")}
          style={styles.optionBox}>
          <View style={styles.iconBox}>
            <Ionicons name="pulse-outline" size={30} color="#fff" />
          </View>
          <Text style={styles.optionText}>Activity</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Activity Section */}
      <View style={styles.activityContainer}>
        <Text style={styles.activityHeading}>Recent Activities</Text>
        <FlatList
          data={activities}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.activityCard}>
              <View>
                <Text style={styles.activityTitle}>{item.title}</Text>
                <Text style={styles.activityInfo}>
                  {item.person} • {item.date}
                </Text>
              </View>
              <MaterialIcons name="keyboard-arrow-right" size={24} color="#555" />
            </View>
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#edededff' },
  headerInner: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  welcome: { fontSize: 22, fontWeight: '700', color: 'white' },
  userInfo: {
    flexShrink: 1,         // allows shrinking if name is long
    maxWidth: '70%',       // limit width so icons stay visible
  },
  role: { fontSize: 15, color: '#E0E0E0' },
  notificationBtn: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 15, padding: 10, position: 'relative' },
  notificationDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'red', position: 'absolute', top: 8, right: 8 },
  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalBox: { width: '80%', backgroundColor: '#fff', borderRadius: 20, padding: 25, alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 10 },
  modalMessage: { fontSize: 15, color: '#555', textAlign: 'center', marginBottom: 10 },
  modalButton: { backgroundColor: '#7B5FDA', paddingVertical: 10, paddingHorizontal: 25, borderRadius: 10, marginTop: 10 },
  modalButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  optionsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 25 },
  optionBox: { width: '47%', alignItems: 'center', marginBottom: 20 },
  iconBox: { width: 80, height: 80, borderRadius: 20, backgroundColor: '#7B5FDA', justifyContent: 'center', alignItems: 'center', marginBottom: 8, shadowColor: '#000', shadowOpacity: 0.25, shadowOffset: { width: 0, height: 3 }, shadowRadius: 4, elevation: 4 },
  optionText: { fontSize: 14, fontWeight: '600', color: '#363636ff' },
  activityContainer: { marginTop: 20, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 20, padding: 15, flex: 1, marginHorizontal: 20 },
  activityHeading: { fontSize: 18, fontWeight: '700', marginBottom: 10, color: '#333' },
  activityCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#ddd' },
  activityTitle: { fontSize: 16, fontWeight: '600', color: '#444' },
  activityInfo: { fontSize: 12, color: '#777' },
});
