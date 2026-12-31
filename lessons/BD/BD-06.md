---
id: "bd-topics"
label: "BD-06"
objective: "bd"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
gitReminder: ["before", "after"]
---

# Find a value in NetworkTables

## What you'll learn

Recognize the topic hierarchy and the difference between publishing and subscribing.

## Why we're learning this

NetworkTables connects robot code, dashboards and devices. When we add a sensor or a Limelight later, knowing where its values live will help us find them.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic

## Remember from previous lessons

- [Keep dashboard data up to date](#bd-update)

## Steps in this lesson

### Understand how the values travel

[[networktables]] is a way for programs on connected devices to exchange named values. Our robot publishes a value; Elastic is a [[subscriber]] that receives it. A topic can have multiple subscribers. In this lesson, the dashboard is read-only.

### Browse the actual names

1. Connect Elastic to your disabled training robot.
2. Open Add Widget and expand the Training group.
3. Identify /Training/AHeld, /Training/RequestedOutput and /Training/ControllerStatus.
4. Check the types and compare the names to your Java field setup.
5. If other device topics are present, browse them without editing or publishing values. Ask a mentor or check the device documentation to identify the publisher and units.

### Add another value

Try publishing a useful new read-only Boolean, number or text value and giving it a descriptive topic name. Keep motor outputs disabled. Use the same declaration and periodic set pattern that you have already learned.

#### Hints

- **Try this hint** — Use the right publisher type for the value. Choose a new name under Training instead of changing the data type of an existing topic.

### Save your feedback tools

Save the layout and commit the project. Later lessons reuse this exact approach for distance data. Interactive dashboards that send settings back to the robot are a separate objective; do not use editable widgets as competition controls.

## Ready to move on?

- I can find a topic and explain its data type and publisher.
- I have a working read-only dashboard with live values and a saved project.

## Further reading

- [WPILib 2026 NetworkTables](https://docs.wpilib.org/en/2026/docs/software/networktables/publish-and-subscribe.html)
- [Elastic widgets](https://frc-elastic.gitbook.io/docs/customizing-your-dashboard/adding-and-customizing-widgets)
