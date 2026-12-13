# Training and Trends — visual directions

These two pages are the first review priority. Training should answer **“What am I doing today and this week?”** Trends should answer **“What changed, and how reliable is the data?”** The options below are independent: pick a layout and a visual style for each. Nothing here has been implemented.

## Training (`/training`)

Current: a Plan / Fencing / Mindset switcher. Plan has week controls and a seven-day selector, but only the selected day's card shows what is scheduled. See the [existing repo screenshot](../docs/screenshots/training.png) for a baseline snapshot, not necessarily the latest state.

| **T-A · Weekly planner** | **T-B · Session first** |
|---|---|
| [![TrainingPeaks weekly calendar](screens/peaks-calendar.png)](screens/peaks-calendar.png) | [![Hevy workout rows](screens/hevy-workout.png)](screens/hevy-workout.png) |
| **Desktop:** seven day tiles with session names or types and a selected-day detail panel. **Phone:** one compact week strip with labeled session types and the selected workout below. | **Desktop and phone:** the selected workout starts directly under the page tabs. A narrow date strip or a week overview opens when needed. |
| Best when arranging the week around club sessions and competitions. The risk is crowding small screens; don't copy the dense calendar grid to mobile. | Best when checking the prescription between sets. The risk is hiding the shape of the week. Borrow Hevy's readable numbers, not a live workout logger. |

**Shared refinements to review**

- **Plan:** make session name and day type the headline; align exercise, sets, reps, and kg so they can be scanned. Show “Coach edit” alongside the session title and keep rationale/reset nearby. [TrainingPeaks Strength Builder screenshot](screens/peaks-strength.png) shows the distinction between prescription and notes. Treat competition and rest as real day states, not empty workouts.
- **Fencing:** lead with the latest synced session; show duration, effort, heart rate and zones where available. Put the session list below; show when a zone estimate is approximate or unavailable. [Strava activity analysis](https://support.strava.com/en-us/articles/15401981-viewing-activities) and [heart-rate zones](https://support.strava.com/en-us/articles/15401762-heart-rate) are layout references, not a request to add a higher-resolution heart-rate feed.
- **Mindset:** give the check-in one unmistakable entry point; place AI insight and earlier entries below it. [WHOOP Journal](https://www.whoop.com/us/en/thelocker/the-whoop-journal/) is a reference for separating capture from interpretation. Keep edit and delete easy to find from an entry.

**Suggested starting point:** T-A on desktop; on mobile use its compact week strip above T-B's workout-first detail. This is one responsive layout, not two modes the athlete has to manage.

## Trends (`/weekly`)

Current: a mixed weekly summary above Recovery / Training / Nutrition tabs. Recovery uses a metric dropdown and a 28-day line; training load and recorded calories use seven-day bars. The Training tab also includes recent activities. Existing repo snapshots: [one](../docs/screenshots/weekly1.png) and [two](../docs/screenshots/weekly2.png).

| **R-A · One chart at a time** | **R-B · Weekly comparison board** |
|---|---|
| [![Oura detail chart with selected HRV reading](screens/oura-hrv.jpg)](screens/oura-hrv.jpg) | [![TrainingPeaks dashboard grouping several charts](screens/peaks-dashboard.png)](screens/peaks-dashboard.png) |
| Put the domain switch first, followed by its key numbers and one large, labeled chart. In Recovery, make the available metrics visible as choices rather than burying all of them in a dropdown. Put exact values and related activity underneath. | Lead with a compact weekly recap and a desktop grid of load, recovery, and fuel charts. Stack them on phones and make each chart a doorway to its domain view. |
| Best for quick reading on a phone. Comparing domains takes a tap. | Best for scanning relationships on desktop. Smaller panels and mixed windows can mislead; don't copy the multiple axes or imply that simultaneous changes prove causation. |

**Shared refinements to review:** show units and date windows next to chart titles (7 vs. 28 days); keep chart values available without hover or relying on color alone; show unavailable readings as gaps, not zero; label calorie charts as **logged intake**, not total intake. Distinguish partial/error/no-data states from real low values. Keep recent activities scannable before expanding them. The Oura screenshot's extra time-range controls are inspiration, not features assumed to exist here.

**Suggested starting point:** R-A as the default. Try a compact cross-domain recap above the tabs only if it's useful enough to justify the extra space.

## Pick the look, separately from layout

- **Sport instrument:** neutral surfaces, tabular numbers, stronger dividers and a single action accent. Use status colors sparingly and pair them with text. Hevy's aligned numbers are a useful reference.
- **Quiet editorial:** more whitespace, large headline numbers and calmer chart grids. Borrow Oura's visual hierarchy, not the full-screen photography or low-contrast text.

Reply with `Training T-A / T-B · Trends R-A / R-B · look: Sport instrument / Quiet editorial`, or mix them and tell me what to keep, change, add or drop. Feature-level IDs are in the [inventory](inventory.md).
