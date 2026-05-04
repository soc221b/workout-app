import { proteinConsumedToday, proteinProgress, proteinTarget } from '../src/utils/protein';

test('protein target uses body weight and multiplier', () => {
  expect(proteinTarget(70, 'metric', 1.6)).toBeCloseTo(112);
});

test('protein consumed sums today logs only', () => {
  const logs = [
    { date: '2026-05-04', proteinAmount: 30 },
    { date: '2026-05-04', proteinAmount: 40 },
    { date: '2026-05-03', proteinAmount: 50 }
  ];
  expect(proteinConsumedToday(logs, '2026-05-04')).toBe(70);
});

test('protein progress caps at 1', () => {
  expect(proteinProgress(200, 100)).toBe(1);
});
