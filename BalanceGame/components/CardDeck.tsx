import React, { useState, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import SwipeCard from './SwipeCard';
import { BalanceQuestion, SwipeDirection, GameResult } from '@/types';
import { useSwipeGesture } from '@/hooks/useSwipeGesture';

interface CardDeckProps {
  questions: BalanceQuestion[];
  onGameComplete: (results: GameResult[]) => void;
  onIndexChange?: (index: number) => void;
}

export default function CardDeck({
  questions,
  onGameComplete,
  onIndexChange,
}: CardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<GameResult[]>([]);

  const { nextCardAnimatedStyle } = useSwipeGesture(() => {});

  const handleSwipe = useCallback(
    (direction: SwipeDirection) => {
      const question = questions[currentIndex];
      const result: GameResult = {
        questionId: question.id,
        selectedOption: direction,
        optionA: question.optionA,
        optionB: question.optionB,
      };

      const newResults = [...results, result];
      const nextIndex = currentIndex + 1;

      setResults(newResults);
      setCurrentIndex(nextIndex);
      onIndexChange?.(nextIndex);

      if (nextIndex >= questions.length) {
        onGameComplete(newResults);
      }
    },
    [currentIndex, questions, results, onGameComplete, onIndexChange]
  );

  if (currentIndex >= questions.length) {
    return null;
  }

  return (
    <View style={styles.container}>
      {currentIndex + 1 < questions.length && (
        <Animated.View style={[styles.nextCardWrapper, nextCardAnimatedStyle]}>
          <SwipeCard
            key={questions[currentIndex + 1].id}
            question={questions[currentIndex + 1]}
            onSwipe={() => {}}
            isTop={false}
          />
        </Animated.View>
      )}

      <SwipeCard
        key={questions[currentIndex].id}
        question={questions[currentIndex]}
        onSwipe={handleSwipe}
        isTop={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextCardWrapper: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
