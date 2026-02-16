import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

export const CARD_WIDTH = SCREEN_WIDTH * 0.9;
export const CARD_HEIGHT = SCREEN_HEIGHT * 0.55;

export const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;
export const SWIPE_VELOCITY_THRESHOLD = 800;
export const MAX_ROTATION = 20;

export const SNAP_BACK_DURATION = 300;
export const FLY_OFF_DURATION = 400;
export const FLY_OFF_DISTANCE = SCREEN_WIDTH * 1.5;
