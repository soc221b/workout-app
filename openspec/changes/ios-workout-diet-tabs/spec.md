## ADDED Requirements

### Requirement: Bottom Tab Navigation
The app SHALL provide a bottom tab bar with exactly two tabs: Today and Setting.

#### Scenario: Launch app
- **WHEN** the user opens the app
- **THEN** the bottom tab bar is visible
- **AND** it contains Today and Setting tabs.

### Requirement: Today Tab Has Diet and Workout Sections
The Today tab SHALL display two sections: Diet and Workout.

#### Scenario: View Today tab
- **WHEN** the user navigates to Today
- **THEN** a Diet section is shown
- **AND** a Workout section is shown.

### Requirement: Diet Quick Protein Logging
The Diet section SHALL support quick protein logging with a single input.

#### Scenario: Open quick log
- **WHEN** the user taps Log in Diet
- **THEN** a log UI opens with one protein input field only.

#### Scenario: Save protein log
- **WHEN** the user enters a positive protein amount and saves
- **THEN** a diet log is recorded for today
- **AND** the Diet progress is refreshed.

### Requirement: Diet Progress Visualization
The Diet section SHALL show protein progress using a half-circle indicator and numeric progress text.

#### Scenario: Display progress
- **WHEN** the Diet section is rendered
- **THEN** a half-circle protein progress indicator is shown
- **AND** text displays `consumed / target` protein values.

### Requirement: Workout Summary and Actions
The Workout section SHALL provide title, Edit and Start actions, and exercise summary.

#### Scenario: View workout summary
- **WHEN** the user opens Today
- **THEN** Workout title appears at top-left
- **AND** Edit appears to the left of Start at top-right
- **AND** summary lists exercises with sets, weight, and reps.

#### Scenario: Start workout
- **WHEN** the user taps Start
- **THEN** the app starts or resumes today's workout session.

### Requirement: Workout Plan Editing
The workout edit view SHALL support editing exercises and sets, reviewing previous logs, and adding exercises.

#### Scenario: Open edit view
- **WHEN** the user taps Edit in Workout section
- **THEN** an editable list of exercises and sets is shown.

#### Scenario: Add set
- **WHEN** the user taps Add set for an exercise
- **THEN** a new editable set row is added under that exercise.

#### Scenario: Add exercise
- **WHEN** the user taps Add exercise
- **THEN** the app prompts for exercise name
- **AND** creates a new exercise entry.

#### Scenario: Open previous logs
- **WHEN** the user taps Previous in edit view
- **THEN** prior workout logs are displayed in a selectable list.

### Requirement: Settings for Body and Nutrition Configuration
The Setting tab SHALL allow profile and protein-target configuration.

#### Scenario: Configure profile and target
- **WHEN** the user opens Setting
- **THEN** they can set measurement system, gender, height, and weight
- **AND** they can set daily protein multiplier based on body weight.
