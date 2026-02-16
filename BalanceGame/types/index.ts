export interface BalanceQuestion {
  id: number;
  optionA: string;
  optionB: string;
  category?: string;
}

export type SwipeDirection = 'left' | 'right';

export interface GameResult {
  questionId: number;
  selectedOption: SwipeDirection;
  optionA: string;
  optionB: string;
}

export interface GameState {
  currentIndex: number;
  results: GameResult[];
  isComplete: boolean;
}
