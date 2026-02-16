import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { COLORS } from '@/constants/colors';
import { GameResult } from '@/types';

export default function ResultScreen() {
  const { results: resultsParam } = useLocalSearchParams<{
    results: string;
  }>();

  const results: GameResult[] = resultsParam
    ? JSON.parse(resultsParam)
    : [];

  const handlePlayAgain = () => {
    router.replace('/game');
  };

  const handleGoHome = () => {
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.emoji}>🎉</Text>
          <Text style={styles.title}>게임 완료!</Text>
          <Text style={styles.subtitle}>
            총 {results.length}개 질문에 답했어요
          </Text>
        </View>

        <View style={styles.resultsList}>
          {results.map((result, index) => {
            const isA = result.selectedOption === 'left';
            const selectedText = isA ? result.optionA : result.optionB;
            const otherText = isA ? result.optionB : result.optionA;
            return (
              <View key={result.questionId} style={styles.resultItem}>
                <View style={styles.resultNumber}>
                  <Text style={styles.resultNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.resultContent}>
                  <Text
                    style={[
                      styles.selectedOption,
                      { color: isA ? COLORS.optionA : COLORS.optionB },
                    ]}
                  >
                    {isA ? 'A' : 'B'}: {selectedText}
                  </Text>
                  <Text style={styles.otherOption}>
                    vs {otherText}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.playAgainButton}
            onPress={handlePlayAgain}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[COLORS.optionA, '#C73659']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>다시 하기</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={handleGoHome}
            activeOpacity={0.8}
          >
            <Text style={styles.homeButtonText}>홈으로</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 48,
  },
  header: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 32,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  resultsList: {
    gap: 12,
    marginBottom: 32,
  },
  resultItem: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  resultNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  resultNumberText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  resultContent: {
    flex: 1,
  },
  selectedOption: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  otherOption: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  buttonsContainer: {
    gap: 12,
  },
  playAgainButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: COLORS.optionA,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 2,
  },
  homeButton: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  homeButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
});
