## 1. Navigation & App Shell (React Native)
- [ ] 1.1 Create React Native iOS app shell with bottom tab navigation: Today, Setting
- [ ] 1.2 Set up React Navigation (`@react-navigation/native`, bottom tabs)
- [ ] 1.3 Scaffold screen-level state containers/hooks for Today and Setting tabs

## 2. Domain Models & Persistence
- [ ] 2.1 Implement models: UserProfile, DietLog, WorkoutPlan, Exercise, ExerciseSet, WorkoutLog
- [ ] 2.2 Add local persistence layer and repositories for profile, diet logs, and workouts
- [ ] 2.3 Add derived calculation helpers for daily protein target and progress

## 3. Today Tab — Diet Section
- [ ] 3.1 Build Diet section header with title (left) and Log button (right)
- [ ] 3.2 Implement quick-log modal with a single protein input field
- [ ] 3.3 Persist protein logs and refresh daily totals
- [ ] 3.4 Build half-circle protein progress indicator and numeric `consumed/target` label

## 4. Today Tab — Workout Section
- [ ] 4.1 Build Workout section header with title, Edit button, and Start button
- [ ] 4.2 Render today workout summary list (exercise name + sets/weight/reps)
- [ ] 4.3 Implement Start flow to create/open today's workout log session

## 5. Workout Plan Edit View
- [ ] 5.1 Build editable exercise list matching summary structure
- [ ] 5.2 Add per-exercise “Add set” action
- [ ] 5.3 Add global “Add exercise” action with name prompt
- [ ] 5.4 Add “Previous” action to open historical workout logs list
- [ ] 5.5 Save edited workout plan and reflect changes on Today tab

## 6. Setting Tab
- [ ] 6.1 Add metric/measurement-system selector
- [ ] 6.2 Add gender, height, and weight inputs with validation
- [ ] 6.3 Add protein multiplier input and target preview
- [ ] 6.4 Persist settings and trigger protein target recalculation

## 7. Quality
- [ ] 7.1 Unit tests (Jest) for protein target/progress calculations and validation rules
- [ ] 7.2 UI/component tests (React Native Testing Library) for critical flows: quick protein log, start workout, edit workout plan
- [ ] 7.3 Accessibility pass for labels, tap targets, and dynamic type support
