import React, { useState, useCallback } from 'react';
import { StyleSheet, SafeAreaView, View } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import CardDeck from '@/components/CardDeck';
import ProgressBar from '@/components/ProgressBar';
import { QUESTIONS } from '@/constants/questions';
import { COLORS } from '@/constants/colors';
import { GameResult } from '@/types';

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function GameScreen() {
  const [shuffledQuestions] = useState(() => shuffleArray(QUESTIONS));
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleGameComplete = useCallback((results: GameResult[]) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.replace({
      pathname: '/result',
      params: { results: JSON.stringify(results) },
    });
  }, []);

  const handleIndexChange = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar current={currentIndex} total={shuffledQuestions.length} />
      <View style={styles.deckContainer}>
        <CardDeck
          questions={shuffledQuestions}
          onGameComplete={handleGameComplete}
          onIndexChange={handleIndexChange}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  deckContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
