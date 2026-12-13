# FencingCoach UI rework — reference pack

Start with **[the branch preview](preview.md)** to review the implemented mobile and desktop UI. The industry references below explain the alternatives and where the design came from.

1. **[Whole-app visual, responsive, chart and motion directions](design-directions.md)** — choose the look and how the app should behave on mobile and desktop.
2. **[Feature inventory and review checklist](inventory.md)** — all current frontend routes and workflows, with a comparable pattern or the closest analogue for each.
3. **[Training and Trends](training-and-trends.md)** — two layout options per page, with trade-offs and a suggested starting point.

**How to review:** send IDs or filenames and say **Keep / Change / Add / Drop**. For example: `V2 keep the typography; UX1 change the mobile dock; CH2 keep the labels; M2 drop the ambient motion; TR1 show the week on desktop.` A reference is a pattern to discuss, not a request to copy the product or add its features. Existing CoachApp screenshots are in [docs/screenshots](../docs/screenshots); they're repo snapshots, not a fresh audit of the live app.

## Local screenshot gallery

Click to open the full image. Official product screenshots and walkthroughs are reproduced here for design review only; their owners retain the rights. Don't ship them in the app. Some vendors' help pages are linked rather than mirrored and may restrict automated access.

| Reference | What to inspect | Source |
|---|---|---|
| [Oura Today](screens/oura-today.png) | Big readiness signal, supporting scores, short interpretation; consider whether the imagery is too dominant. | [Oura app guide](https://support.ouraring.com/hc/en-us/articles/42987005571859-How-to-Use-the-Oura-App) |
| [Oura HRV](screens/oura-hrv.jpg) | One metric with a readable value, marked point, date and a lightweight chart grid. | [Oura Trends guide](https://support.ouraring.com/hc/en-us/articles/360055983614-Using-Trends) |
| [Strava Fitness](screens/strava-fitness-2.png) | Mobile trend graph, range controls and headline score. | [Strava Fitness guide](https://support.strava.com/en-us/articles/15401765-fitness) |
| [TrainingPeaks week](screens/peaks-calendar.png) · [strength](screens/peaks-strength.png) · [dashboard](screens/peaks-dashboard.png) | Week-at-a-glance, structured prescriptions and dense desktop analysis. Older guide examples; borrow the structure, not the styling. | [TrainingPeaks athlete guide](https://www.trainingpeaks.com/learn/trainingpeaks-athlete-user-guide/) |
| [Hevy workout](screens/hevy-workout.png) | Numeric hierarchy for sets/reps/load on a phone. | [Hevy workout tracking](https://www.hevyapp.com/features/best-way-to-track-workouts/) |
| [MacroFactor Describe (animated)](screens/macrofactor-describe.gif) | Move from description to editable items rather than directly committing a log. | [MacroFactor Describe guide](https://help.macrofactorapp.com/en/articles/216-log-foods-with-describe) |
| [Eat This Much shopping](screens/eat-this-much-groceries.avif) | Compact task list for a real shopping trip. | [Eat This Much grocery list](https://www.eatthismuch.com/meal-planning-with-grocery-list) |
| [Fencing Time pools](screens/fencing-time-pool.jpg) | Fencing-specific pool semantics; a domain reference, not a style reference. | [Fencing Time screenshot gallery](https://www.fencingtime.com/Home/Screenshots) |
| [VS Code coach-action analogue](screens/vscode-checkpoint.png) | Visible change receipt next to the conversation. Checkpoint rollback itself is not the behavior to copy. | [VS Code edit review](https://code.visualstudio.com/docs/agents/run/review-code-edits) |
| [Linear mobile](screens/linear-mobile.webp) · [Linear desktop](screens/linear-desktop.webp) | Mobile toolbar vs. desktop sidebar/workspace. Cross-industry UX reference, not an athletic visual identity. | [Mobile redesign with demo](https://linear.app/changelog/2025-10-16-mobile-app-redesign) · [Desktop design write-up](https://linear.app/now/how-we-redesigned-the-linear-ui) |
