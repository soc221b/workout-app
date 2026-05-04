import { Exercise, UserProfile, DietLog } from '../models/types';

export interface AppState {
  profile: UserProfile;
  dietLogs: DietLog[];
  todayWorkout: Exercise[];
}

export const defaultState: AppState = {
  profile: {
    gender: 'undisclosed',
    height: 170,
    weight: 70,
    measurementSystem: 'metric',
    proteinMultiplier: 1.6
  },
  dietLogs: [],
  todayWorkout: [
    { name: 'Squat', sets: [{ reps: 5, weight: 100 }] },
    { name: 'Bench Press', sets: [{ reps: 5, weight: 80 }] }
  ]
};
