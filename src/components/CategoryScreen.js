import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';

export default function CategoryScreen({ categories, allCards, onSelect }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Categories</Text>
      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Pressable style={styles.btn} onPress={() => onSelect(item)}>
            <Text style={styles.btnText}>{item}</Text>
            <Text style={styles.count}>
              {/* {allCards.filter(c => c.category === item).length} Cards */}
              {allCards.filter(c => c.category?.trim() === item?.trim()).length} Cards
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  btn: { 
    backgroundColor: '#fff', padding: 20, borderRadius: 12, 
    marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between',
    elevation: 2 
  },
  btnText: { fontSize: 18, fontWeight: '600' },
  count: { color: '#888' }
});