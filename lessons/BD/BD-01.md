---
id: "bd-open"
label: "BD-01"
objective: "bd"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
gitReminder: ["before", "after"]
---

# Open Elastic and connect to the robot

## What you'll learn

Distinguish the dashboard, Driver Station and console.

## Why we're learning this

The robot can tell us what it thinks is happening. Instead of guessing whether a button or sensor works, we can display that information live.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic

## Remember from previous lessons

- [Meet your programming tools](#gs-tools)
- [Connect to the training robot](#mm-connect)
- [Build and deploy your motor program](#mm-deploy)

## Steps in this lesson

### Recognize the three different displays

- Driver Station: connects to the robot, selects modes and enables/disables it.
- Console/log: messages and errors over time.
- Elastic: customizable display of values sent by the robot.

Elastic is for observing data and setup in these lessons, not a replacement for Driver Station or a competition control board.

### Open the dashboard

The [official connection guide](https://frc-elastic.gitbook.io/docs/getting-started/connecting-to-your-robot) shows the settings for this version. An empty display is normal until we publish our own data.

1. Keep the training robot Disabled in Driver Station (do not press Enable). Connect as in [Connect to the training robot](#mm-connect).
2. In VS Code, open the WPILib command palette using the logo at the top right (or Ctrl+Shift+P and search WPILib).
3. Choose Start Tool, then Elastic.
4. Open Elastic settings and choose the approved robot connection option for team 5167. Ask a mentor if the training network uses a different address.
5. Confirm Elastic reports a connection and Driver Station still shows Disabled.

![Team training network: connected Elastic settings and connection status.](BD-01-01.png)

### Create a separate dashboard practice project

1. Create a Java Timed Robot project named DashboardPractice using the assigned legacy WPILib version.
2. Set up a local Git repository for DashboardPractice using [Initialize Git](#gs-git-init). Make an [initial commit](#gs-first-commit). This keeps your dashboard practice separate from your motor project.
3. Reuse the controller import, declaration and initialization from [Create a controller object](#mc-controller) in DashboardPractice.
4. Do not add motor calls to this project; this branch will first display values with the robot disabled.

## Get an error?

### Elastic is disconnected

Check the approved network and connection settings. The dashboard must connect to the actual robot NetworkTables server. Do not enable just to make widgets appear.

## Ready to move on?

- I can distinguish the dashboard from Driver Station.
- I opened Elastic and verified its connection to the training robot.
- I created DashboardPractice with its own Git repository and controller setup.

## Further reading

- [WPILib 2026: Elastic](https://docs.wpilib.org/en/2026/docs/software/dashboards/elastic.html)
- [Elastic connection guide](https://frc-elastic.gitbook.io/docs/getting-started/connecting-to-your-robot)
