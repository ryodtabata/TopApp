import { Dimensions, StyleSheet, Text, View } from 'react-native';
import Swiper from 'react-native-deck-swiper';

import { useState } from 'react';
export default function Home() {
  // Generate a large array of cards
  const initialCards = Array.from({ length: 1000 }, (_, i) => `Card ${i + 1}`);
  const [cardIndex, setCardIndex] = useState(0);

  return (
    <View style={styles.container}>
      <Swiper
        cards={initialCards}
        cardIndex={cardIndex}
        renderCard={(card) => (
          <View style={styles.card}>
            <Text style={styles.text}>{card}</Text>
          </View>
        )}
        stackSize={3}
        backgroundColor={'#f0f0f0'}
        cardVerticalMargin={40}
        containerStyle={styles.swiper}
        onSwiped={(index) => {
          if (index === initialCards.length - 1) {
            setCardIndex(0); // Reset to first card for infinite loop
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  swiper: {
    flex: 1,
    width: Dimensions.get('window').width,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    flex: 0.85,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E8E8E8',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    elevation: 3,
  },
  text: {
    fontSize: 24,
    color: '#333',
  },
});
