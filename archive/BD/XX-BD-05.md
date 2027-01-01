---
id: "bd-update"
label: "BD-05"
objective: "bd"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
---

# Keep dashboard data up to date

## What you'll learn

Publish changing values from periodic methods, not just initialization.

## Why we're learning this

A dashboard is only helpful if the reading represents something recent. A value that looked correct once can become misleading.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic

## Remember from previous lessons

- [Make dashboard values understandable](#bd-labels)
- [Request motor output](#mm-output)

## Steps in this lesson

### Compare initialization and periodic use

We created the publishers once as class fields. We update their values inside `robotPeriodic()`, which runs repeatedly (normally around every 20 ms in our TimedRobot setup), including when Disabled.

- Field initialization: create the object once.
- Periodic code: read the latest input and send a new value.
- Dashboard: displays data it receives; its refresh rate can differ from the robot cycle.

### Check a changing value

A frozen or disconnected display is not evidence that the robot stopped. Driver Station Disable and the physical cutoff remain our safety controls.

1. With the robot disabled, move the gamepad and watch AHeld and RequestedOutput.
2. Release all controls and verify the current values return to zero or false.
3. Disconnect the controller from the laptop while disabled; confirm status reports disconnected.
4. Reconnect and test again.

### Avoid a common error

If we put `requestedOutput.set(request)` only in initialization, the displayed number would be a snapshot from startup. Keep the calculation and publication together in periodic code. Avoid making a publisher again on each call.

## Ready to move on?

- I can explain why the publishers are fields and their set calls are periodic.
- I observed changing readings and a disconnect status.
