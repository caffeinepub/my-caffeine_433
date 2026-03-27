# Тест: Четырёхугольники

## Current State
New project, no existing application files.

## Requested Changes (Diff)

### Add
- Quiz game with 9 geometry questions about quadrilaterals (from uploaded image)
- Multiple choice answers A–E per question
- Correct answers computed mathematically: 1C, 2B, 3D, 4D, 5C, 6D, 7C, 8A, 9A
- Results screen after last question showing score (X out of 9)
- Leaderboard showing all attempts in the current session (name + score), sorted by score descending
- "Back to start" button on results screen and leaderboard
- Name entry screen before quiz starts

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Frontend-only app (no backend needed — session data stays in React state)
2. Screens: Start (name input) → Quiz (question by question) → Results → Leaderboard
3. Questions and answers stored as constants in the frontend
4. Session leaderboard stored in React state (array of {name, score})
5. After quiz, push result to leaderboard, show results screen with score
6. Leaderboard screen shows all session results sorted by score
7. "Back to start" resets quiz state and returns to start screen
