# Work-order usability backlog

Status: captured from the latest physical iPhone feedback; not scheduled or implemented. These are backlog IDs, not new 3C phases or a 3C-R2 detour. Finish the currently agreed control-help work before reprioritizing them.

## WO-UX-1 — Optional date shortcut for unfinished work orders

The operator requested tapping the calendar/date on a work order that is not completed to edit scheduling. The current chip shows a target/due date, not a booked appointment. The existing Edit action already opens a date field (`wo-duedate`). A later proposal should consider using the chip as an optional shortcut to that editor with the date field focused, preserving Save/Cancel and leaving status unchanged. Decide how orders without a date are handled. Completed-card chips should remain read-only for this shortcut unless separately agreed; this does not remove the existing Edit action.

Acceptance questions: target date versus appointment date/time, field naming, phone native date-picker behavior, keyboard/focus, cancellation, persistence and overdue recalculation. Do not promise appointment booking or dispatch. No new date field, calendar integration or action is added in the clipboard-help change.

## WO-UX-2 — Choose which board stages to see

The operator reported a crowded screen and suggested subcolumns/choices at the top. Explore a compact stage selector or collapsible stage columns so people can choose the visible work. Coordinate this with existing All/Open/Unassigned/Completed quick filters rather than adding overlapping controls or another navigation layer without review.

Before implementation, confirm whether the requested top choices refer to work-order stages or broader app sections. Questions to resolve: one stage versus several, empty-column behavior, relation to current count filters, phone versus desktop layout, reset/reload behavior, accessibility, hidden demo-example recovery and export scope. Retain access to every tool and all records. This is a design proposal for later; no board layout/filter behavior changes are authorized by recording it.

## Current route

3C-R1 is closed on the latest user-reported iPhone test, with goal/priority screenshots and no exact iOS/browser version or deployed commit recorded. Handbook help merged in PR #119. Copy/Paste State help is the current partial 3C slice. Remaining control help precedes 3D’s combined walkthrough and the four guided-demo phase-4 scenarios. These backlog ideas do not silently change that route.
