---
id: "rs-display"
label: "RS-02"
objective: "rs"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station", "REV 2m Distance Sensor SDK 2026.0.0 / Rev2mDistanceSensor", "Legacy roboRIO I2C port"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
---

# Watch the measured distance in Elastic

## What you'll learn

Publish raw sensor data as a numeric topic and test it with a ruler.

## Why we're learning this

Before asking the motor to respond, we need to see whether the sensor behaves the way we expect.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic
- REV 2m Distance Sensor (REV-31-1505) on mentor-verified roboRIO I2C port

## Remember from previous lessons

- [Read a distance sensor](#rs-distance)
- [Display a numeric motor request](#bd-number)
- [Make dashboard values understandable](#bd-labels)

## Steps in this lesson

### Reuse the numeric publisher

Add both imports if they are not already present.

<!-- code: {"file": "Robot.java · imports", "copy": true, "highlights": [{"from": 1, "to": 2}]} -->
```java
import edu.wpi.first.networktables.NetworkTableInstance;
import edu.wpi.first.networktables.DoublePublisher;
```

### Name the distance topic

Create the publisher as a field. Use the unit in the topic name to avoid confusion.

<!-- code: {"file": "Robot.java · fields", "copy": true, "highlights": [{"from": 1, "to": 5}]} -->
```java
private DoublePublisher distancePub =
    NetworkTableInstance.getDefault()
        .getTable("Training")
        .getDoubleTopic("Distance_m")
        .publish();
```

### Publish the number

Inside robotPeriodic(), after the existing sensor-reading line, add this one line. For now this is a raw diagnostic number, not permission to move.

<!-- code: {"file": "Robot.java · inside robotPeriodic()", "copy": true, "highlights": [{"from": 1, "to": 1}]} -->
```java
distancePub.set(distanceM);
```

### Observe known distances

1. Build and deploy while disabled. Connect Elastic and add /Training/Distance_m as a read-only numeric widget.
2. With the stationary disabled rig, position a flat non-human test object at two or three mentor-approved distances.
3. Compare the dashboard values to a ruler or tape measure. Move the object within the sensor’s tested field of view.
4. Observe what happens when the target moves out of view; do not treat that reading as a safe clearance.
5. Record any differences in your notes. The next lesson checks whether a number is usable.

![Actual stationary REV 2m Distance Sensor and flat test target positioned at a known distance.](RS-02-01.png)

## Get an error?

### The display is negative or never changes

The library returns -1 for an invalid range (which becomes -0.001 m after conversion). Check the I2C port, connections, sensor setup, automatic mode and field of view with a mentor; keep outputs disabled.

## Ready to move on?

- I can see the distance change in meters.
- I compared a reading to a known distance and understand a raw value may be unreliable.

## Further reading

- [REV 2m Distance Sensor documentation](https://docs.revrobotics.com/rev-crossover-products/sensors/2m-distance)
- [REV 2m sensor Java library (2026)](https://github.com/REVrobotics/2m-Distance-Sensor/blob/v2026.0.0/Source/src/main/java/com/revrobotics/Rev2mDistanceSensor.java)
