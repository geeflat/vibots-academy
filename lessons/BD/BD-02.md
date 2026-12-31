---
id: "bd-boolean"
label: "BD-02"
objective: "bd"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
---

# Display whether a button is held

## What you'll learn

Publish a Boolean value and add a read-only widget.

## Why we're learning this

We already know how to use a button in our code. Now we can see the value the code is reading, even when the robot is disabled.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic

## Remember from previous lessons

- [Open Elastic and connect to the robot](#bd-open)
- [Understand Boolean values](#mc-boolean)
- [Create a controller object](#mc-controller)
- [Declare a motor variable](#mm-declare)
- [Request motor output](#mm-output)

## Steps in this lesson

### Import the dashboard classes

We will use NetworkTables rather than a season-specific dashboard API. Put these imports with the others.

<!-- code: {"file": "Robot.java · imports", "copy": true, "highlights": [{"from": 1, "to": 2}]} -->
```java
import edu.wpi.first.networktables.NetworkTableInstance;
import edu.wpi.first.networktables.BooleanPublisher;
```

### Create a place for the value

A [[topic]] is a named piece of data. A [[publisher]] sends values to it. Put this field in class Robot, outside the methods; it stays alive while the program runs. The topic path will be /Training/AHeld.

<!-- code: {"file": "Robot.java · fields", "copy": true, "highlights": [{"from": 1, "to": 5}]} -->
```java
private BooleanPublisher aHeld =
    NetworkTableInstance.getDefault()
        .getTable("Training")
        .getBooleanTopic("AHeld")
        .publish();
```

#### Code explained

- **BooleanPublisher** — The class (object type) for a publisher that sends only Boolean values.
- **NetworkTableInstance.getDefault()** — Selects the robot program’s usual NetworkTables connection.
- **getTable("Training")** — Groups our training values under one name.
- **getBooleanTopic("AHeld")** — Names this particular Boolean value.
- **publish()** — Creates the publisher object.

### Send the current button value

The previous code chooses the NetworkTables instance, table and Boolean topic, then creates a publisher. Now we send the button state through that publisher to Elastic.

Add this to the existing empty `robotPeriodic()` method (create it once if absent). Unlike teleopPeriodic(), it runs while disabled too. This project has no motor calls.

<!-- code: {"file": "Robot.java · inside robotPeriodic()", "copy": true, "highlights": [{"from": 1, "to": 2}]} -->
```java
aHeld.set(controller.isConnected()
    && controller.getAButton());
```

#### Code explained

- **aHeld.set(...)** — Sends the latest Boolean result to the topic.
- **&&** — The reading is false if the controller is disconnected.

### Add the widget

Use the [Elastic widget guide](https://frc-elastic.gitbook.io/docs/customizing-your-dashboard/adding-and-customizing-widgets) if you need help finding the widget.

1. Keep the robot Disabled in Driver Station (do not press Enable). Build and deploy.
2. In Elastic choose Add Widget.
3. Expand Training or search for AHeld. Drag the Boolean display to the dashboard.
4. Press and release A. Watch the read-only indicator change.
5. Verify no motors move. Save your dashboard layout if desired.

![Read-only AHeld Boolean widget in Elastic on the mentor-approved training robot.](BD-02-01.png)

## Get an error?

### AHeld does not appear

Check connection, build/deploy, capitalization, topic path and whether robotPeriodic() is running.

## Ready to move on?

- I can explain what a publisher does.
- I can see a Boolean value change in Elastic while disabled.

## Further reading

- [WPILib 2026: publishing and subscribing](https://docs.wpilib.org/en/2026/docs/software/networktables/publish-and-subscribe.html)
- [Elastic widget guide](https://frc-elastic.gitbook.io/docs/customizing-your-dashboard/adding-and-customizing-widgets)
