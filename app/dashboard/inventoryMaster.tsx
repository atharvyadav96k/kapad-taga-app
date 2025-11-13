import HeaderComponent from '@/components/HeaderComponent';
import { StyleSheet, Text, View } from 'react-native';

export default function InventoryMaster() {
  return (
    <View style={styles.main}>
      <HeaderComponent HeaderTextComponent={<Text style={styles.headerText}>Inventory Master</Text>} />
      <View style={styles.container}></View>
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
  },
});
