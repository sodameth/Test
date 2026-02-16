import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { BalanceQuestion, SwipeDirection } from '@/types';
import { COLORS } from '@/constants/colors';
import { CARD_WIDTH, CARD_HEIGHT } from '@/constants/layout';
import { useSwipeGesture } from '@/hooks/useSwipeGesture';

interface SwipeCardProps {
  question: BalanceQuestion;
  onSwipe: (direction: SwipeDirection) => void;
  isTop: boolean;
}

export default function SwipeCard({ question, onSwipe, isTop }: SwipeCardProps) {
  const {
    gesture,
    cardAnimatedStyle,
    optionAOverlayStyle,
    optionBOverlayStyle,
  } = useSwipeGesture(onSwipe);

  const cardContent = (
    <View style={styles.cardInner}>
      <View style={styles.header}>
        <Text style={styles.vsText}>VS</Text>
        {question.category && (
          <Text style={styles.categoryText}>
            #{question.category}
          </Text>
        )}
      </View>

      <View style={styles.optionsContainer}>
        <View style={[styles.optionSide, styles.optionLeft]}>
          <Animated.View style={[styles.selectedOverlay, styles.selectedLeft, optionAOverlayStyle]} />
          <Text style={styles.directionHint}>← 스와이프</Text>
          <Text style={styles.optionLabel}>A</Text>
          <Text style={styles.optionText}>{question.optionA}</Text>
        </View>

        <View style={styles.divider} />

        <View style={[styles.optionSide, styles.optionRight]}>
          <Animated.View style={[styles.selectedOverlay, styles.selectedRight, optionBOverlayStyle]} />
          <Text style={styles.directionHint}>스와이프 →</Text>
          <Text style={styles.optionLabel}>B</Text>
          <Text style={styles.optionText}>{question.optionB}</Text>
        </View>
      </View>
    </View>
  );

  if (!isTop) {
    return (
      <View style={[styles.card, styles.cardShadow]}>
        {cardContent}
      </View>
    );
  }

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.card, styles.cardShadow, cardAnimatedStyle]}>
        {cardContent}
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 24,
    backgroundColor: COLORS.cardBackground,
    position: 'absolute',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  cardShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  cardInner: {
    flex: 1,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  vsText: {
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.textPrimary,
    letterSpacing: 8,
    textShadowColor: COLORS.optionA,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  categoryText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  optionsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionSide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 16,
    paddingVertical: 24,
  },
  optionLeft: {},
  optionRight: {},
  divider: {
    width: 1,
    height: '60%',
    backgroundColor: COLORS.divider,
    marginHorizontal: 8,
  },
  directionHint: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  optionLabel: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  optionText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
    lineHeight: 26,
  },
  selectedOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  selectedLeft: {
    backgroundColor: COLORS.optionA,
  },
  selectedRight: {
    backgroundColor: COLORS.optionB,
  },
});
