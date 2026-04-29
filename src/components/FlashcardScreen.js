import React, { useState, useRef } from 'react';
import { View, Text, Pressable, Animated, StyleSheet, SafeAreaView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function FlashcardScreen({ cards, category, onBack }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;

  const handleFlip = () => {
    const toValue = flipped ? 0 : 180;
    Animated.spring(flipAnim, { toValue, useNativeDriver: true, friction: 8 }).start();
    setFlipped(!flipped);
  };

  const next = () => {
    setFlipped(false);
    flipAnim.setValue(0);
    setIndex((prev) => (prev + 1) % cards.length);
  };

  const prev = () => {
    setFlipped(false);
    flipAnim.setValue(0);
    setIndex((prev) => (prev - 1 + cards.length) % cards.length);
  }

  const frontRotate = flipAnim.interpolate({ inputRange: [0, 180], outputRange: ['0deg', '180deg'] });
  const backRotate = flipAnim.interpolate({ inputRange: [0, 180], outputRange: ['180deg', '360deg'] });

  return (
    <SafeAreaView style={styles.container}>
      <Pressable onPress={onBack} style={styles.backBtn}>
        <Text style={styles.backBtnText}>← Back to Categories</Text>
      </Pressable>

      <Text style={styles.catName}>{category.toUpperCase()}</Text>
      <Text style={styles.counter}>{index + 1} of {cards.length}</Text>

      <Pressable onPress={handleFlip} style={styles.cardBox}>
        <Animated.View style={[styles.card, { transform: [{ rotateY: frontRotate }] }]}>
          <Text style={styles.QandA}>Question</Text>
          <Text style={styles.txt}>{cards[index]?.question}</Text>
        </Animated.View>
        <Animated.View style={[styles.card, styles.back, { transform: [{ rotateY: backRotate }], position: 'absolute' }]}>
          <Text style={[styles.QandA, { color: '#fff' }]}>Answer</Text>
          <Text style={[styles.txt, { color: '#fff' }]}>{cards[index]?.answer}</Text>
        </Animated.View>
      </Pressable>
      <View style={styles.buttonContainer}>
       
        <Pressable style={styles.nextBtn} onPress={prev}>
          <Text style={styles.nextBtnText}>Prev</Text>
          {/* <Ionicons name="arrow-back" size={24} color="#6200ee" /> */}
        </Pressable>

         <Pressable style={styles.nextBtn} onPress={next}>
          <Text style={styles.nextBtnText}>Next</Text>
          {/* <Ionicons name="arrow-forward" size={24} color="#6200ee" /> */}
        </Pressable>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', alignItems: 'center', justifyContent: 'center' },
  backBtn: { position: 'absolute', top: 50, left: 20 },
  backBtnText: { color: '#6200ee', fontWeight: 'bold' },
  catName: { fontSize: 12, fontWeight: 'bold', color: '#6200ee', letterSpacing: 2, marginBottom: 5 },
  counter: { fontSize: 14, color: '#888', marginBottom: 20 },
  cardBox: { width: 320, minHeight: 250 },
  card: { width: '100%', minHeight: 250, backgroundColor: '#fff', borderRadius: 20, justifyContent: 'center', alignItems: 'center', backfaceVisibility: 'hidden', padding: 25, elevation: 5 },
  back: { backgroundColor: '#6200ee', top: 0 },
  txt: { fontSize: 20, textAlign: 'center', fontWeight: '500', color: '#333' },
  nextBtn: { marginTop: 50, paddingVertical: 10, paddingHorizontal: 10, borderRadius: 10},
  nextBtnText: { fontSize: 16, fontWeight: 'bold', color: '#215f06' },
  QandA: { fontSize: 18, fontWeight: '600', marginBottom: 60, textDecorationLine: 'underline', color: '#333' },
  buttonContainer: {
    // This is the magic line that puts them side-by-side
    flexDirection: 'row',

    // This spreads them out or centers them
    justifyContent: 'center',

    // Adds a gap between the buttons (if supported in your version)
    gap: 110,

   
    alignItems: 'center',
  }

});