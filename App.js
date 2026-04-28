// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Papa from 'papaparse';
import CategoryScreen from './src/components/CategoryScreen';
import FlashcardScreen from './src/components/FlashcardScreen';
import { StatusBar } from 'expo-status-bar';

const URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS6TzKfnCDDVhClGf1kkZQOjcvMvl-vff-AQXjeOerByjLv7FVLdPc9bufBjB4HJBY434oXzou_tyap/pub?output=csv';

export default function App() {
  // 1. ALL STATES MUST BE DEFINED AT THE TOP
  const [allData, setAllData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [loading, setLoading] = useState(true); // <--- This line defines 'loading'

  useEffect(() => {
    fetch(URL)
      .then(res => res.text())
      .then(csv => {
        Papa.parse(csv, {
          header: true,
          complete: (results) => {
            const data = results.data.filter(r => r.question && r.category);
            setAllData(data);
            setCategories([...new Set(data.map(item => item.category))]);
            setLoading(false); // <--- This updates it
          }
        });
      });
  }, []);

  // 2. NOW WE CAN SAFELY CHECK THE VALUE
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // 3. THE REST OF YOUR RENDER LOGIC
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <View style={{ flex: 1 }}>
        {selectedCat ? (
          <FlashcardScreen
            category={selectedCat}
            cards={allData.filter(c => c.category === selectedCat)}
            onBack={() => setSelectedCat(null)}
          />
        ) : (
          <CategoryScreen
            categories={categories}
            allCards={allData}
            onSelect={(cat) => setSelectedCat(cat)}
          />
        )}
      </View>
    </SafeAreaProvider>
  );
}