import { Gesture } from 'react-native-gesture-handler';
import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolation,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import {
  SWIPE_THRESHOLD,
  SWIPE_VELOCITY_THRESHOLD,
  FLY_OFF_DISTANCE,
  FLY_OFF_DURATION,
  MAX_ROTATION,
  SCREEN_WIDTH,
} from '@/constants/layout';
import { SwipeDirection } from '@/types';

export function useSwipeGesture(onSwipe: (direction: SwipeDirection) => void) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const hasPassedThreshold = useSharedValue(false);

  const triggerThresholdHaptic = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const triggerConfirmHaptic = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const gesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-15, 15])
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY * 0.3;

      if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
        if (!hasPassedThreshold.value) {
          hasPassedThreshold.value = true;
          runOnJS(triggerThresholdHaptic)();
        }
      } else {
        hasPassedThreshold.value = false;
      }
    })
    .onEnd((event) => {
      const shouldSwipe =
        Math.abs(event.translationX) > SWIPE_THRESHOLD ||
        Math.abs(event.velocityX) > SWIPE_VELOCITY_THRESHOLD;

      if (shouldSwipe) {
        const direction: SwipeDirection =
          event.translationX > 0 ? 'right' : 'left';
        const exitX =
          direction === 'right' ? FLY_OFF_DISTANCE : -FLY_OFF_DISTANCE;

        translateX.value = withTiming(
          exitX,
          { duration: FLY_OFF_DURATION, easing: Easing.out(Easing.cubic) },
          (finished) => {
            if (finished) {
              runOnJS(onSwipe)(direction);
            }
          }
        );
        translateY.value = withTiming(translateY.value * 2, {
          duration: FLY_OFF_DURATION,
        });
        runOnJS(triggerConfirmHaptic)();
      } else {
        translateX.value = withSpring(0, { damping: 15, stiffness: 150 });
        translateY.value = withSpring(0, { damping: 15, stiffness: 150 });
      }
    });

  const cardAnimatedStyle = useAnimatedStyle(() => {
    const rotation = interpolate(
      translateX.value,
      [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
      [-MAX_ROTATION, 0, MAX_ROTATION],
      Extrapolation.CLAMP
    );
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotation}deg` },
      ],
    };
  });

  const optionAOverlayStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1, 0],
      Extrapolation.CLAMP
    ),
  }));

  const optionBOverlayStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP
    ),
  }));

  const nextCardAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      Math.abs(translateX.value),
      [0, SWIPE_THRESHOLD],
      [0.92, 1],
      Extrapolation.CLAMP
    );
    const opacity = interpolate(
      Math.abs(translateX.value),
      [0, SWIPE_THRESHOLD],
      [0.7, 1],
      Extrapolation.CLAMP
    );
    return {
      transform: [{ scale }],
      opacity,
    };
  });

  return {
    gesture,
    translateX,
    cardAnimatedStyle,
    optionAOverlayStyle,
    optionBOverlayStyle,
    nextCardAnimatedStyle,
  };
}
