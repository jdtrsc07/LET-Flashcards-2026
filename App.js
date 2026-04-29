import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Papa from 'papaparse';
import CategoryScreen from './src/components/CategoryScreen';
import FlashcardScreen from './src/components/FlashcardScreen';
import { StatusBar } from 'expo-status-bar';

const URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS6TzKfnCDDVhClGf1kkZQOjcvMvl-vff-AQXjeOerByjLv7FVLdPc9bufBjB4HJBY434oXzou_tyap/pub?output=csv';

export default function App() {
  const [allData, setAllData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 1. Define the reusable fetch function
  const loadDataFromSheet = () => {
    return new Promise((resolve, reject) => {
      fetch(URL)
        .then(res => res.text())
        .then(csv => {
          Papa.parse(csv, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
              const data = results.data.filter(r => r.question && r.category);
              setAllData(data);
              
              // Use .trim() to prevent "category 4" vs "category4" issues
              const uniqueCategories = [...new Set(data.map(item => item.category?.trim()))];
              setCategories(uniqueCategories);
              
              setLoading(false);
              resolve(); // Tells the app the fetch is finished
            },
            error: (error) => {
              console.error(error);
              setLoading(false);
              resolve(); // Resolve anyway to stop the spinner
            }
          });
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
          resolve();
        });
    });
  };

  // 2. Initial load on startup
  useEffect(() => {
    loadDataFromSheet();
  }, []);

  // 3. Manual refresh handler
  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await loadDataFromSheet();
    } finally {
      // 'finally' ensures this runs even if the internet fails
      setRefreshing(false); 
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: '#f5f5f5' }}>
        <ActivityIndicator size="large" color="#2196F3" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <View style={{ flex: 1 }}>
        {selectedCat ? (
          <FlashcardScreen
            category={selectedCat}
            cards={allData.filter(c => c.category?.trim() === selectedCat?.trim())}
            onBack={() => setSelectedCat(null)}
          />
        ) : (
          <CategoryScreen
            categories={categories}
            allCards={allData}
            onSelect={(cat) => setSelectedCat(cat)}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        )}
      </View>
    </SafeAreaProvider>
  );
}