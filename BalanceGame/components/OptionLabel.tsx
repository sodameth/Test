import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  SharedValue,
} from 'react-native-reanimated';
import { COLORS } from '@/constants/colors';
import { SWIPE_THRESHOLD } from '@/constants/layout';

interface OptionLabelProps {
  translateX: SharedValue<number>;
}

export default function OptionLabel({ translateX }: OptionLabelProps) {
  const leftLabelStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD * 1.2, -SWIPE_THRESHOLD * 0.5, 0],
      [1, 0.5, 0],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1.2, 0.8],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const rightLabelStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD * 0.5, SWIPE_THRESHOLD * 1.2],
      [0, 0.5, 1],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0.8, 1.2],
      Extrapolation.CLAMP
    );
    return {
      opacity,
      transform: [{ scale }],
    };
  });

  return (
    <>
      <Animated.View style={[styles.label, styles.leftLabel, leftLabelStyle]}>
        <Text style={[styles.labelText, { color: COLORS.optionA }]}>A!</Text>
      </Animated.View>
      <Animated.View style={[styles.label, styles.rightLabel, rightLabelStyle]}>
        <Text style={[styles.labelText, { color: COLORS.optionB }]}>B!</Text>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    position: 'absolute',
    top: 60,
    zIndex: 100,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 3,
  },
  leftLabel: {
    left: 24,
    borderColor: COLORS.optionA,
  },
  rightLabel: {
    right: 24,
    borderColor: COLORS.optionB,
  },
  labelText: {
    fontSize: 32,
    fontWeight: '900',
  },
});
