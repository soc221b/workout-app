## Overview
This design introduces a two-tab iOS app centered on daily execution: protein tracking and workout completion. The iOS client is implemented in React Native (TypeScript), with architecture that separates UI state from persistence to support iterative feature growth.

## Information Architecture
- Root navigation: React Navigation `BottomTabNavigator`
  - `TodayScreen`
    - `DietSection`
    - `WorkoutSection`
  - `SettingScreen`

## Data Model
### UserProfile
- `id: UUID`
- `gender: enum { male, female, other, undisclosed }`
- `height: Double`
- `weight: Double`
- `measurementSystem: enum { metric, imperial }`
- `proteinMultiplier: Double` (e.g., 1.6 g/kg/day)

### DietLog
- `id: UUID`
- `date: Date`
- `proteinAmount: Double`
- `createdAt: Date`

### ExerciseSet
- `id: UUID`
- `reps: Int`
- `weight: Double`

### Exercise
- `id: UUID`
- `name: String`
- `sets: [ExerciseSet]`

### WorkoutPlan
- `id: UUID`
- `date: Date`
- `exercises: [Exercise]`

### WorkoutLog
- `id: UUID`
- `date: Date`
- `planId: UUID?`
- `exercises: [Exercise]`
- `completedAt: Date?`

## Derived Calculations
- `proteinTarget = weightInKg * proteinMultiplier`
- `proteinConsumedToday = sum(DietLog.proteinAmount where date == today)`
- `proteinProgress = min(proteinConsumedToday / proteinTarget, 1.0)`

## UI Behavior
### Diet Section
- Header row: title (left), Log action (right)
- Log action opens a lightweight modal with one numeric input and save/cancel
- Progress view displays half-circle gauge + text `Xg / Yg`

### Workout Section
- Header row: title (left), Edit then Start actions (right)
- Summary card lists exercises and each set prescription (`weight x reps`, grouped by set count)
- Start action creates/opens today workout session and transitions to active workout flow

### Workout Edit View
- Editable exercise list with set rows
- Add set button under each exercise
- Add exercise button at end of list; prompts for exercise name
- Previous button opens a historical log list for reference

## Persistence
- Initial implementation can use React Native local persistence (e.g., AsyncStorage for baseline, SQLite/Realm as future upgrade).
- Store logs by date to support today dashboard and history.
- Normalize weight units internally to kg for consistent protein target calculations.

## Validation Rules
- Protein input must be positive number
- Reps must be positive integer
- Weight must be non-negative
- Protein multiplier range guard (e.g., 0.1–5.0)
- Height and weight required before computing target

## Non-Goals (Initial Change)
- Cloud sync
- Social sharing
- Advanced analytics charts beyond half-circle progress
- Wearables integrations

## React Native Technical Notes
- Use TypeScript for screens, models, and view-model/state modules.
- Suggested libraries: `@react-navigation/bottom-tabs` for tabs and `react-native-svg` for half-circle progress.
- Keep domain logic framework-agnostic so calculations can be unit tested in pure TypeScript.
