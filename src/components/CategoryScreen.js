
import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// Add 'refreshing' and 'onRefresh' to your props
export default function CategoryScreen({ categories, allCards, onSelect, refreshing, onRefresh }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Categories</Text>
      
      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        // Add the RefreshControl component here
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
            colors={['#2196F3']} // Customize the loader color
          />
        }
        renderItem={({ item }) => (
          <Pressable style={styles.btn} onPress={() => onSelect(item)}>
            <Text style={styles.btnText}>{item}</Text>
            <Text style={styles.count}>
              {allCards.filter(c => c.category?.trim() === item?.trim()).length} Cards
            </Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, paddingTop: 60 },
//   title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
//   btn: { 
//     backgroundColor: '#fff', padding: 20, borderRadius: 12, 
//     marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between',
//     elevation: 2 
//   },
//   btnText: { fontSize: 18, fontWeight: '600' },
//   count: { color: '#888' }
// });
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    paddingTop: 60,
    backgroundColor: '#f5f5f5' // Recommended: Force a light background for the screen too
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginBottom: 20,
    color: '#000' // Force the title to be black
  },
  btn: { 
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 12, 
    marginBottom: 10, 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    elevation: 2 
  },
  btnText: { 
    fontSize: 9, 
    fontWeight: '400',
    color: '#333' // <--- FORCE DARK GREY/BLACK COLOR HERE
  },
  count: { 
    color: '#888' // This is already grey, but you can leave it as is
  }
});