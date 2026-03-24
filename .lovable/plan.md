

# 🗡️ Solo Leveling — Personal Growth System

A dark, gaming-inspired personal development tracker modeled after Solo Leveling's status window UI. Track your physique, intelligence, nutrition, and habits while leveling up with XP.

---

## 1. Authentication & Profile
- **Sign up / Login** page with email & password
- **Player profile** with username, current level, rank title (E-Rank → S-Rank), and total XP
- Dark themed auth screens matching the overall aesthetic

## 2. Status Window (Dashboard)
The main screen — your "Status Window" panel, styled like Solo Leveling's glowing blue UI:
- **Player Info**: Name, Level, Rank, XP bar showing progress to next level
- **Four stat categories** displayed as RPG-style stats:
  - 🏋️ **Strength** (physique — workouts, body measurements)
  - 🧠 **Intelligence** (IQ — study hours, books, puzzles)
  - 🍎 **Vitality** (nutrition — meals, water, calories)
  - ⚡ **Discipline** (habits — streaks, sleep, routines)
- Each stat has its own level based on logged activity

## 3. Daily Logging
- Simple forms to log daily entries for each stat category:
  - **Strength**: Exercise type, duration, reps/weight
  - **Intelligence**: Study/reading time, topic, notes
  - **Vitality**: Meals logged, water intake, calories
  - **Discipline**: Habit checklist (customizable habits)
- Each log entry earns XP toward that stat and overall level

## 4. XP & Leveling System
- XP earned per logged activity (e.g., +10 XP per workout, +5 XP per habit checked)
- **Overall Level** with increasing XP thresholds per level
- **Rank progression**: E → D → C → B → A → S → SS → SSS
- Level-up notifications styled as Solo Leveling system alerts ("⚠️ You have leveled up!")

## 5. Rewards & Milestones
- Unlock **titles** at rank milestones (e.g., "Shadow Soldier" at B-Rank)
- **Streak rewards** for consecutive daily logging
- Achievement badges (e.g., "7-Day Warrior", "100 Workouts", "Book Worm")
- Rewards page showing all unlocked and locked achievements

## 6. Progress & History
- Weekly/monthly charts showing stat growth over time
- Activity log / history of all entries
- Streak counters for each category

## 7. Visual Design
- **Dark theme** with glowing blue/purple accents
- RPG-style panels with borders and glow effects
- System notification popups for level-ups and achievements
- Stat bars and progress indicators with animated fills

## 8. Database (Supabase)
- User profiles, daily logs, stats, achievements, and XP all stored in Supabase
- Row-level security so each user only sees their own data
- Real-time XP calculation based on logged activities

