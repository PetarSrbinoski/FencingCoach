# UI rework — branch preview

Screenshots use test data. Desktop: 1440 × 900. Mobile: 390 × 844. See the [reference pack](README.md) for the industry examples or the [feature inventory](inventory.md) for individual workflows.

| Screen | Desktop | Mobile | What changed |
|---|---|---|---|
| Today | [Light](preview/1440-light-today.png) | [Light](preview/390-light-today.png) · [Dark](preview/390-dark-today.png) | Readiness and the next training session lead; recovery metrics link to Trends. |
| Training | [Light](preview/1440-light-training.png) | [Light](preview/390-light-training.png) | Select a day in the week and read its prescription without leaving the planner. |
| Trends | [Light](preview/1440-light-trends.png) | [Light](preview/390-light-trends.png) · [Dark](preview/390-dark-trends.png) | Charts show a selected value and date, with an exact-values table and gaps for missing readings. |
| Nutrition | [Light](preview/1440-light-nutrition.png) | [Light](preview/390-light-nutrition.png) · [Dark](preview/390-dark-nutrition.png) | The diary date stays visible; desktop gives quick logging and entries separate columns. |
| Competitions | [Light](preview/1440-light-competitions.png) | [Light](preview/390-light-competitions.png) | The next event is visually distinct. |
| Coach | [Light](preview/1440-light-coach.png) | [Light](preview/390-light-coach.png) | History, transcript, and composer are visually separate; action receipts stay with the conversation. |
| Coach memory | [Light](preview/1440-light-memory.png) | [Light](preview/390-light-memory.png) | Memory preferences and saved items have distinct sections. |
| Garmin | [Light](preview/1440-light-garmin.png) | [Light](preview/390-light-garmin.png) | Connection status comes before actions. |
| Profile | [Light](preview/1440-light-profile.png) | [Light](preview/390-light-profile.png) | Save and draft status are easier to spot. |
| Keyboard shortcuts | [Light](preview/1440-light-shortcuts.png) | [Light](preview/390-light-shortcuts.png) | The help dialog lists all navigation shortcuts. |

The visual direction is a fencing bout sheet drawn in ink: `#e30000` on primary controls and charts, with contrast-adjusted red for smaller text, slanted display titles, and bold outline icons. The crossed-blades stamp is the signature; the readiness gauge and Trends chart carry the visual emphasis. The polish pass follows [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop) (CC BY 4.0), keeping navigation quiet and dropping the next-event color wash.

Desktop keeps a sidebar; mobile has a labeled dock and a More sheet. The continuous background animation and sweeping route transitions are gone. The remaining short transitions honor system reduced motion and the in-app pause control.

**Keyboard shortcuts:** press `Alt` + `Shift` + `1–8` to open the sidebar destinations in order. Press `Alt` + `Shift` + `K` for the complete list, or use the keyboard button in the sidebar or More menu. Shortcuts pause while you type or while a menu or dialog is open.

For feedback, name a screen and say **keep / change / add / drop**. For example: “Training: keep the seven-day strip; change how the sets and reps are lined up.”
