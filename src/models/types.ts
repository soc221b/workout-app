export type MeasurementSystem = 'metric' | 'imperial';

export interface UserProfile {
  gender: 'male' | 'female' | 'other' | 'undisclosed';
  height: number;
  weight: number;
  measurementSystem: MeasurementSystem;
  proteinMultiplier: number;
}

export interface DietLog {
  date: string;
  proteinAmount: number;
}

export interface ExerciseSet {
  reps: number;
  weight: number;
}

export interface Exercise {
  name: string;
  sets: ExerciseSet[];
}
