---
id: "bd-labels"
label: "BD-04"
objective: "bd"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
---

# Make dashboard values understandable

## What you'll learn

Label units and display useful text status.

## Why we're learning this

When somebody else looks at a dashboard, they should know what the number means without reading the robot code.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic

## Remember from previous lessons

- [Display a numeric motor request](#bd-number)

## Steps in this lesson

### Add a text publisher

Add the import beside BooleanPublisher and DoublePublisher.

<!-- code: {"file": "Robot.java · imports", "copy": true, "highlights": [{"from": 1, "to": 1}]} -->
```java
import edu.wpi.first.networktables.StringPublisher;
```

### Declare the status topic

Place this field with the other two publishers.

<!-- code: {"file": "Robot.java · fields", "copy": true, "highlights": [{"from": 1, "to": 5}]} -->
```java
private StringPublisher controllerStatus =
    NetworkTableInstance.getDefault()
        .getTable("Training")
        .getStringTopic("ControllerStatus")
        .publish();
```

#### Code explained

- **StringPublisher** — The class (object type) for a publisher that sends text rather than a number or Boolean.

### Publish a readable status

Add this to robotPeriodic() after the previous telemetry.

<!-- code: {"file": "Robot.java · inside robotPeriodic()", "copy": true, "highlights": [{"from": 1, "to": 5}]} -->
```java
if (controller.isConnected()) {
    controllerStatus.set("Connected");
} else {
    controllerStatus.set("Disconnected");
}
```

### Organize a small display

1. Keep the robot Disabled in Driver Station (do not press Enable). Build and deploy.
2. Add the ControllerStatus text display in Elastic.
3. Give each widget a descriptive label. Distinguish requested output (fraction), angle (degrees), and distance (meters) when using those measurements in later lessons.
4. With outputs disabled, disconnect and reconnect the USB gamepad at the laptop and observe the controller status. Do not disconnect robot electrical wiring while powered.

## Ready to move on?

- I can tell a number, Boolean and text display apart.
- I labeled the values so another student can understand them.
