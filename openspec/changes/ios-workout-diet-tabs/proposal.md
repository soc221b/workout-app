## Why
Users need a focused iOS fitness companion that combines daily protein tracking and workout execution in one place. Current workflows often split meal logging and training plans across different apps, creating friction and reducing adherence.

## What Changes
- Add a new iOS app experience built with React Native, with a bottom tab bar containing:
  - **Today** tab
  - **Setting** tab
- In **Today**, add two primary sections:
  - **Diet** section with quick protein logging and progress visualization
  - **Workout** section with daily plan summary, session start, and plan editing
- In **Setting**, add profile and nutrition configuration:
  - Measurement unit/metric configuration
  - Gender, height, and weight fields
  - Daily protein multiplier based on body weight

## User Experience Scope
### Today → Diet
- Title at top-left
- "Log" button at top-right that opens quick-entry with only a protein input field
- A half-circle progress indicator showing protein intake progress
- Numeric progress text showing current protein intake vs target

### Today → Workout
- Title at top-left
- "Edit" button left of "Start" button
- "Start" button at top-right to begin today's training
- Summary list of today's exercises
- For each exercise: sets, weight, reps

### Workout Edit View
- Exercise list similar to summary but editable
- "Previous" button at top-right to open prior workout logs
- "Add set" at the bottom of each exercise
- "Add exercise" at the bottom of all exercises
- Adding an exercise requires entering exercise name

### Setting
- Configure measurement system (metric/imperial as applicable)
- Set gender, height, weight
- Set target protein multiplier (grams per unit body weight per day)

## Impact
- Introduces core data models for user profile, diet logs, workout plans, workout logs
- Adds tab-based navigation and daily dashboard flow
- Enables foundational tracking loop (plan → execute → review)


## Implementation Constraint
- iOS client implementation must use React Native (JavaScript/TypeScript), not native SwiftUI/UIKit screens.
