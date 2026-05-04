import { DietLog, MeasurementSystem } from '../models/types';

export const toKg = (weight: number, measurementSystem: MeasurementSystem): number =>
  measurementSystem === 'imperial' ? weight * 0.45359237 : weight;

export const proteinTarget = (weight: number, measurementSystem: MeasurementSystem, multiplier: number): number =>
  toKg(weight, measurementSystem) * multiplier;

export const proteinConsumedToday = (logs: DietLog[], todayIsoDate: string): number =>
  logs.filter((log) => log.date === todayIsoDate).reduce((sum, log) => sum + log.proteinAmount, 0);

export const proteinProgress = (consumed: number, target: number): number => {
  if (target <= 0) return 0;
  return Math.min(consumed / target, 1);
};
