import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { COLORS } from '@/constants/colors';

export default function HomeScreen() {
  const handleStart = () => {
    router.push('/game');
  };

  return (
    <LinearGradient
      colors={[COLORS.background, '#0F3460', COLORS.background]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <View style={styles.titleSection}>
            <Text style={styles.emoji}>🎯</Text>
            <Text style={styles.title}>밸런스 게임</Text>
            <Text style={styles.subtitle}>
              둘 중 하나, 당신의 선택은?
            </Text>
          </View>

          <View style={styles.instructionSection}>
            <View style={styles.instructionRow}>
              <Text style={styles.instructionIcon}>👈</Text>
              <Text style={styles.instructionText}>
                왼쪽 스와이프 = A 선택
              </Text>
            </View>
            <View style={styles.instructionRow}>
              <Text style={styles.instructionIcon}>👉</Text>
              <Text style={styles.instructionText}>
                오른쪽 스와이프 = B 선택
              </Text>
            </View>
            <View style={styles.instructionRow}>
              <Text style={styles.instructionIcon}>📱</Text>
              <Text style={styles.instructionText}>
                폰을 돌려가며 플레이!
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.startButton}
            onPress={handleStart}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[COLORS.optionA, '#C73659']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.startButtonGradient}
            >
              <Text style={styles.startButtonText}>게임 시작</Text>
            </LinearGradient>
          </TouchableOpacity>

          <Text style={styles.questionCount}>총 20개 질문</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 48,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.textPrimary,
    letterSpacing: 2,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  instructionSection: {
    width: '100%',
    marginBottom: 48,
    gap: 16,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
  },
  instructionIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  instructionText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  startButton: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: COLORS.optionA,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  startButtonGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButtonText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 2,
  },
  questionCount: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 16,
  },
});
