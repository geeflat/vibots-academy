---
id: "bd-number"
label: "BD-03"
objective: "bd"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
---

# Display a numeric motor request

## What you'll learn

Publish a double and observe joystick changes.

## Why we're learning this

A Boolean tells us yes or no. A number can tell us how much power the driver is requesting, or how far away a target is.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic

## Remember from previous lessons

- [Display whether a button is held](#bd-boolean)
- [Use joystick position as motor output](#mc-proportional)
- [Add deadband and test proportional control](#mc-deadband)

## Steps in this lesson

### Import the numeric publisher

Add one more import, leaving the existing NetworkTables imports in place.

<!-- code: {"file": "Robot.java · imports", "copy": true, "highlights": [{"from": 1, "to": 1}]} -->
```java
import edu.wpi.first.networktables.DoublePublisher;
```

### Create a numeric topic

Add this field alongside aHeld.

<!-- code: {"file": "Robot.java · fields", "copy": true, "highlights": [{"from": 1, "to": 5}]} -->
```java
private DoublePublisher requestedOutput =
    NetworkTableInstance.getDefault()
        .getTable("Training")
        .getDoubleTopic("RequestedOutput")
        .publish();
```

#### Code explained

- **DoublePublisher** — The class (object type) for a publisher that sends double values.
- **RequestedOutput** — A descriptive topic name. The value is a fraction, not a measured speed.

### Calculate and publish the request

Add these lines below the existing aHeld.set(...) call inside robotPeriodic(). No motor receives this value. The disabled-only exercise calculates the output we would ask for.

<!-- code: {"file": "Robot.java · inside robotPeriodic()", "copy": true, "highlights": [{"from": 1, "to": 9}]} -->
```java
double request = 0.0;
if (controller.isConnected()) {
    request = -controller.getLeftY();
    if (request >= -0.05 && request <= 0.05) {
        request = 0.0;
    }
    request = request * 0.10;
}
requestedOutput.set(request);
```

#### Code explained

- **request** — The name of a local variable that holds this call’s calculated output request.
- **-controller.getLeftY()** — Makes forward stick movement positive, just as in our motor-control lesson.
- **requestedOutput.set(request)** — Publishes the number after applying the deadband and scale.

### Watch the number change

1. Keep the robot Disabled in Driver Station (do not press Enable). Build and deploy.
2. In Elastic add the RequestedOutput numeric display from Training.
3. Move the left stick and release it; predict positive, negative and zero values.
4. Rename the widget Requested output (fraction). Check that it never represents actual measured speed.

## Ready to move on?

- I can publish a double.
- I can change the joystick value and explain the number shown.

## Further reading

- [WPILib 2026: NetworkTables](https://docs.wpilib.org/en/2026/docs/software/networktables/publish-and-subscribe.html)
