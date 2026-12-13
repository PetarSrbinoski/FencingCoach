# Whole-app design directions

The redesign covers **Today, Training, Trends, Nutrition, Competitions, Coach, Garmin, Profile, and the shared navigation and states**. The goal is fast daily use on a phone and a useful workspace on desktop, with one recognizably fencing-specific visual identity. Pick a look, then tell me which UX, chart and motion patterns belong in it.

## Look and feel

| Direction | Visual reference | How it could feel in FencingCoach |
|---|---|---|
| **V1 · Precision sport** | [Strava Fitness](screens/strava-fitness-2.png) + [Hevy](screens/hevy-workout.png) | Crisp numbers, disciplined alignment, crisp separators, a confident sport accent. Workouts, results and food quantities read quickly. Strongest on dense screens; keep it from looking like a spreadsheet. |
| **V2 · Quiet editorial** | [Oura Today](screens/oura-today.png) + [Oura Trends](screens/oura-hrv.jpg) | Larger headlines, warmer surfaces, more breathing room and calm chart styling. Strongest for Today, recovery and guidance. Avoid making the hero so large that tomorrow's competition or today's training falls below the fold. |
| **V3 · Understated workspace** | [Linear desktop](screens/linear-desktop.webp) + [Linear UI refresh write-up](https://linear.app/now/behind-the-latest-design-refresh) | Recessive navigation, consistent headers, compact lists and context panels. Strongest for Coach, competition review and libraries. Keep some visual character so it still feels like an athlete's app. |

**Brand decision (`V4`):** keep the existing fencer as a small accent on Today, replace it with a static fencing mark, or remove the illustration. Use existing [fencer artwork](../frontend/public/fencer-comic.png) as the starting reference. Don't put decorative art behind charts, text or forms. **Suggested mix:** V1 for controls and numbers, V2 for Today and recovery, V3 for desktop layout. Keep the same type, spacing and semantic status colors across both themes.

## Mobile and desktop UX

| ID | Pattern to review | What it means here |
|---|---|---|
| **UX1** | [Linear mobile toolbar demo](https://linear.app/changelog/2025-10-16-mobile-app-redesign) and [Oura's Today/Vitals/My Health separation](https://ouraring.com/blog/new-oura-app-experience/) | **Phone:** keep everyday routes within easy reach and secondary routes discoverable in More. Make the current destination obvious; the dock, safe area and keyboard must not cover the composer, form footer or chart tools. Decide whether Trends or Competitions deserves a permanent slot instead of one of the current four. |
| **UX2** | [Linear desktop workspace](screens/linear-desktop.webp) and [TrainingPeaks calendar](screens/peaks-calendar.png) | **Desktop:** use available width to keep context visible: week and selected session, conversation list and thread, event list and selected event. Keep a single focused column for reading and simple forms. Don't turn every page into three columns. |
| **UX3** | [MacroFactor's editable Describe draft](https://help.macrofactorapp.com/en/articles/216-log-foods-with-describe) and [Apple Fitness Summary demo](https://www.youtube.com/watch?v=-RSUkzo1cnI) | **Responsive review flows:** use sheets for short phone tasks (portion, filter, event details), a full-height screen for long reviews, and inline or side-panel detail on desktop when the original context matters. Keep Save, Log and Accept distinct, and don't discard a draft by hiding a panel. The Apple demo is for card and sheet transitions, not a request for dashboard customization. |
| **UX4** | [VS Code edit review](https://code.visualstudio.com/docs/agents/run/review-code-edits) and [Apple Health data sources](https://support.apple.com/en-us/108779) | **System feedback:** show a compact result where the action happened; keep provenance or technical details one step deeper. Design explicit states for pending, stale, partial, empty and failed; give users a clear retry, cancel or undo when available. |

## Charts and data displays

| ID | Visual reference | Candidate treatment |
|---|---|---|
| **CH1 · Headline gauges** | [Oura readiness](screens/oura-today.png), [Apple Fitness summary](https://support.apple.com/en-ca/guide/iphone/-iph4c34a8a95/ios) | One hero readiness number with a labeled band, date and freshness. Consider simple aligned macro bars for comparing intake/targets; use rings only where a quick glance is more important than comparison. Show the numbers and units, not just a filled arc. |
| **CH2 · Recovery lines** | [Oura's dark HRV detail](screens/oura-hrv.jpg) vs. [Strava's bright, filled trend](screens/strava-fitness-2.png) | Choose **line-only** versus **light area fill**. Low-contrast grid, clear date/units, bolder selected point and readable latest/average. No interpolation over missing readings or invented baselines. On touch select a point by tap/scrub; desktop can add hover, with keyboard access and a values view. |
| **CH3 · Load and intake bars** | [TrainingPeaks dashboard](screens/peaks-dashboard.png), [Carbon chart anatomy](https://www.carbondesignsystem.com/building-blocks/data-visualization/chart-anatomy) and [interactive tooltips](https://charts.carbondesignsystem.com/tooltips) | Use seven aligned bars with a zero baseline and a visible selected day. Use comparable scales only where valid; distinguish no recorded value from zero. Put load, logged calories and differently scaled metrics in separate panels rather than layering incompatible axes. |
| **CH4 · Sessions and targets** | [Strava heart-rate analysis](https://support.strava.com/en-us/articles/15401762-heart-rate), [Cronometer diary](https://support.cronometer.com/hc/en-us/articles/360018171731-Diary-Overview) | Use labeled horizontal zone bars (with estimate labels), target-vs-actual rows for nutrition and compact before/after numbers in competition previews. Keep exact values visible or directly accessible. Don't make a chart when two numbers and a label make the comparison clearer. |

Across themes and devices: no color-only meaning, disappearing axis labels, hover-only readings, or chart redraws that block input. Treat 7-day and 28-day windows explicitly. Start comparisons with normal, sparse and unavailable data, not just a perfect dataset.

## Motion and interaction feel

The current app has route transitions with a lighter phone fallback, moving background contours, a fencer illustration, and a pause control that respects reduced motion. Decide separately what to keep for **feedback**, **navigation**, and **personality**.

| ID | Reference | Candidate treatment |
|---|---|---|
| **M1 · Functional motion** | [Fluent motion examples](https://fluent2.microsoft.design/motion), [Carbon productive motion](https://v10.carbondesignsystem.com/guidelines/motion/overview/) | Fast pressed/focus feedback; move the selected tab indicator or reveal details only when that clarifies a change. Avoid replaying a staggered entrance for every panel on every visit. Errors and save confirmations remain readable without animation. |
| **M2 · Navigation and sheets** | [Linear mobile video](https://webassets.linear.app/files/ornj730p/production/a92afa8b13f8dbec818bae657db6eb64e800bcd6.mp4), [Apple Fitness demo](https://www.youtube.com/watch?v=-RSUkzo1cnI) | Keep the dock/sidebar still. Try a short content fade for top-level switches and a directional transition only for drill-in/back or a sheet. Phone gestures should feel immediate; desktop can use equally short panel motion without a full-screen reveal. Maintain scroll, focus and back navigation. |
| **M3 · Charts** | [Carbon chart rendering guidance](https://v10.carbondesignsystem.com/guidelines/motion/overview/) | Briefly emphasize the new selection or changed series. Do not redraw a chart from zero when switching tabs or animate a line across missing data. With reduced motion, reveal the final state immediately. |
| **M4 · Personality** | [Oura Today's hero](screens/oura-today.png) as a reference for *where* to put atmosphere; [Fluent motion](https://fluent2.microsoft.design/motion) for restraint. | Compare **static background everywhere**, **one short fencer accent on Today**, or **keep ambient contours on Today only**. No background movement behind charts or forms. Preserve the system reduced-motion path and app-level pause if optional motion remains. |

**Suggested first review:** V1/V2 mix; UX1 + UX2; CH2 line-only with strong selected point; M1 + M2 for everyday motion, and static background or a Today-only accent for M4. These are starting points, not commitments. After approval, compare the same four representative flows at phone and desktop sizes: Today → Training, a Trends chart, Nutrition draft → review, and Coach → action receipt. Then apply the approved patterns to the rest of the app, including long forms and error states.
