---
id: "rs-threshold"
label: "RS-04"
objective: "rs"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station", "REV 2m Distance Sensor SDK 2026.0.0 / Rev2mDistanceSensor", "Legacy roboRIO I2C port"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
---

# Stop a motor request at a distance threshold

## What you'll learn

Use a condition to permit or block positive output; test on a stationary rig first.

## Why we're learning this

We can use a measurement just like a joystick value in an if statement. This time we want the sensor to veto a driver’s request.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic
- REV 2m Distance Sensor (REV-31-1505) on mentor-verified roboRIO I2C port

## Remember from previous lessons

- [Decide whether a reading can be trusted](#rs-valid)
- [Run a motor while a button is held](#mc-else)
- [Use comparisons to make decisions](#mc-relational)
- [Make your motor move](#mm-test)
- [Create a helper method that returns a value](#oc-return)

## Steps in this lesson

### Decide what is allowed

A [[threshold]] is a value at which behavior changes. For this exercise, 0.30 m is illustrative, not a safe stopping distance. Choose a verified threshold within the tested range with your mentor.

### Calculate permission without moving anything

Add a helper as a separate method inside Robot. It returns a fraction from zero to one. Initially it is either zero or one.

<!-- code: {"file": "Robot.java · new forwardLimit() method", "copy": false, "highlights": [{"from": 1, "to": 6}]} -->
```java
private double forwardLimit() {
    if (!distanceValid || distanceM <= 0.30) {
        return 0.0;
    }
    return 1.0;
}
```

#### Code explained

- **!distanceValid** — Invalid readings block forward requests.
- **distanceM <= 0.30** — At or inside the example stop threshold, allow no forward request.
- **return 1.0** — At greater valid distances, permit the already approved output limit, not unrestricted power.

### Show permission in Elastic

Add a field like the previous numeric publisher, but use a new topic.

<!-- code: {"file": "Robot.java · fields", "copy": true, "highlights": [{"from": 1, "to": 5}]} -->
```java
private DoublePublisher forwardLimitPub =
    NetworkTableInstance.getDefault()
        .getTable("Training")
        .getDoubleTopic("ForwardLimit_fraction")
        .publish();
```

### Display the calculation

Append this line to the existing robotPeriodic(), after updating the sensor and publishing distance/validity.

<!-- code: {"file": "Robot.java · inside robotPeriodic()", "copy": true, "highlights": [{"from": 1, "to": 1}]} -->
```java
forwardLimitPub.set(forwardLimit());
```

### Verify before enabling any output

1. With the robot disabled, deploy and add ForwardLimit_fraction to Elastic.
2. Position the target at a known valid distance above the threshold, then within it.
3. Predict and verify zero or one in each case. Verify invalid means zero.
4. Ask your mentor to check the actual range, threshold and stop behavior. Do not attach these readings to motor motion until the validity exercise succeeds.

## Ready to move on?

- I can explain how a condition turns distance into permission.
- I verified that close or invalid readings give zero permission with no motor movement.

## Further reading

- [REV 2m Distance Sensor documentation](https://docs.revrobotics.com/rev-crossover-products/sensors/2m-distance)
- [REV 2m sensor Java library (2026)](https://github.com/REVrobotics/2m-Distance-Sensor/blob/v2026.0.0/Source/src/main/java/com/revrobotics/Rev2mDistanceSensor.java)
