import { Ionicons } from '@expo/vector-icons';
import { Tabs, useLocalSearchParams } from 'expo-router';

export default function BillTabsLayout() {
  const { billId } = useLocalSearchParams(); // get dynamic billId

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007bff',
      }}
    >
      <Tabs.Screen
        name="adddata"
        options={{
          title: 'Chalan Data',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cube-outline" size={size} color={color} />
          ),
        }}
        initialParams={{ billId }} // pass billId to this page too
      />
      {/* Bill Details Tab */}
      <Tabs.Screen
        name="bill" // points to index.tsx inside [billId] folder
        options={{
          title: 'Bill Details',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="document-text-outline" size={size} color={color} />
          ),
        }}
        initialParams={{ billId }} // pass billId to the page
      />
    </Tabs>
  );
}
