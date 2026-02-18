
export type EmotionStatus = 'calme' | 'concentration' | 'stress' | 'surcharge';

export interface UserProfile {
  name: string;
  age: string;
  profileType: string;
  sensitivity: string[];
  favoriteMusic: string;
  baseStress: number;
  parentMode: boolean;
  notifications: boolean;
}

export interface AppState {
  currentStress: number;
  currentHR: number;
  status: EmotionStatus;
  isSimulatingNoise: boolean;
  isRegulating: boolean;
  learningProgress: number;
  highContrast: boolean;
  textSize: 'normal' | 'large' | 'extra-large';
}

export interface HistoryEntry {
  time: string;
  stress: number;
  activity: string;
  noise: number;
}
