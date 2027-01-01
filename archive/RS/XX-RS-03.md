---
id: "rs-valid"
label: "RS-03"
objective: "rs"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station", "REV 2m Distance Sensor SDK 2026.0.0 / Rev2mDistanceSensor", "Legacy roboRIO I2C port"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
---

# Decide whether a reading can be trusted

## What you'll learn

Use the sensor validity flag, measured distance and timestamp to recognize invalid or stale data.

## Why we're learning this

A sensor returning a number does not mean the measurement is safe to use. Missing, stale or poor-quality distance must not authorize forward motion.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic
- REV 2m Distance Sensor (REV-31-1505) on mentor-verified roboRIO I2C port

## Remember from previous lessons

- [Watch the measured distance in Elastic](#rs-display)
- [Understand Boolean values](#mc-boolean)
- [Use comparisons to make decisions](#mc-relational)
- [Remember a value between method calls](#oc-scope)
- [Give your settings names](#oc-constants)
- [Create a helper method that performs an action](#oc-method)

## Steps in this lesson

### Add a working validity display

We want Elastic to show a distance and a yes/no indicator telling us whether the reading passes all our checks. We will assemble the complete sensor-checking example, observe the indicator, then look at why it changes.

Keep Driver Station Disabled (do not press Enable) throughout this lesson. This project has no motor-output calls. Do not use the distance or validity value to control a motor yet.

### Import the helper types

Add these beside the existing imports. `Timer.getFPGATimestamp()` tells us the roboRIO's current time in seconds. The REV SDK uses the same clock to timestamp its measurements.

<!-- code: {"file": "Robot.java · imports", "copy": true, "highlights": [{"from": 1, "to": 2}]} -->
```java
import edu.wpi.first.wpilibj.Timer;
import edu.wpi.first.networktables.BooleanPublisher;
```

### Remember the latest reading and validity

Add these fields in Robot, outside all methods. The sample age limit and measurement range are illustrative; a mentor must validate them against the actual sensor and rig before using them for movement. The minimum of 0.05 m reflects the REV specification's 5 cm minimum; readings outside the mentor-tested range must not permit movement.

<!-- code: {"file": "Robot.java · fields", "copy": false, "highlights": [{"from": 1, "to": 10}]} -->
```java
private double distanceM = 0.0;
private boolean distanceValid = false;
private static final double MAX_AGE_S = 0.15;
private static final double MIN_RANGE_M = 0.05;
private static final double MAX_RANGE_M = 1.0;
private BooleanPublisher validPub =
    NetworkTableInstance.getDefault()
        .getTable("Training")
        .getBooleanTopic("DistanceValid")
        .publish();
```

#### Code explained

- **distanceM** — The name of the field holding the latest reading in meters.
- **distanceValid** — The name of a Boolean field that tells us whether we may use the reading.
- **MAX_AGE_S** — The name of a constant holding the maximum allowed measurement age in seconds.

### Add the complete measurement helper

Add the complete helper inside the Robot class, outside any other method. Keep every comparison in the Boolean expression; we will examine the checks individually after observing the dashboard. This is a conservative diagnostic guard, not a guarantee of synchronized or safety-rated measurements.

<!-- code: {"file": "Robot.java · new updateDistance() method", "copy": false, "highlights": [{"from": 2, "to": 4}, {"from": 6, "to": 13}]} -->
```java
private void updateDistance() {
    double measuredAt = distanceSensor.getTimestamp();
    distanceM = distanceSensor.getRange(Unit.kMillimeters) / 1000.0;
    double age = Timer.getFPGATimestamp() - measuredAt;

    distanceValid = distanceSensor.isEnabled()
        && distanceSensor.isRangeValid()
        && measuredAt >= 0.0
        && measuredAt == distanceSensor.getTimestamp()
        && age >= 0.0 && age <= MAX_AGE_S
        && Double.isFinite(distanceM)
        && distanceM >= MIN_RANGE_M
        && distanceM <= MAX_RANGE_M;
}
```

### Publish both values

Replace the earlier contents of robotPeriodic() with these lines. This uses the class fields now rather than a new local distanceM.

<!-- code: {"file": "Robot.java · inside robotPeriodic()", "copy": true, "highlights": [{"from": 1, "to": 3}]} -->
```java
updateDistance();
distancePub.set(distanceM);
validPub.set(distanceValid);
```

### Observe the working validity display

This is a conservative teaching guard, not a safety-rated sensor or guarantee of synchronized samples.

1. Build and deploy with Driver Station Disabled (do not press Enable). Add the DistanceValid Boolean display to Elastic beside the measured distance from RS-02.
2. With a suitable stationary target, confirm the Boolean becomes true only after new valid measurements arrive.
3. Move the target out of the tested range or field of view and confirm the reading is not treated as valid.
4. With the mentor, test a sensor-communication loss using an approved test procedure or simulation. Never disconnect live I2C or power wiring. The REV native driver is roboRIO-specific; do not assume desktop simulation emulates this sensor.
5. Observe the validity flag on loss/recovery. If the status behavior is not reliable, stop here and ask your mentor before proceeding.

![Elastic showing the measured distance and validity indicator from the approved distance sensor.](RS-03-01.png)

### Distinguish three checks

Now examine the working `updateDistance()` helper. A number alone does not tell us whether the measurement is usable. The Boolean expression requires all three categories of checks to pass.

#### Elements explained

- **Sensor status** — `distanceSensor.isEnabled()` and `distanceSensor.isRangeValid()` must both return true. The sensor's enabled state is independent of Driver Station Enable.
- **Sensible range** — `Double.isFinite(distanceM)` rejects NaN and infinity. The following comparisons require the distance to be between the mentor-approved `MIN_RANGE_M` and `MAX_RANGE_M`, inclusive.
- **Recent reading** — A [[stale]] reading can look perfectly sensible but no longer describe the current world. The timestamp and age comparisons require an actual, recent reading, and reject an update observed during the read sequence.

### Follow the measurement age

`measuredAt` is the name of a local variable holding the timestamp of the last successful measurement. The SDK returns a negative timestamp before the first reading.

For example, if the clock reads `12.20` seconds and the measurement happened at `12.10` seconds, the age is roughly `0.10` seconds. With the example maximum age of `0.15` seconds, that age passes the time-limit check. If the measurement occurred at `11.90`, the age would be roughly `0.30` seconds and the check would fail.

- `measuredAt >= 0.0` requires an actual measurement timestamp.
- `measuredAt == distanceSensor.getTimestamp()` rejects a timestamp update observed during the reads. Equality does not guarantee synchronized measurements.
- `age >= 0.0 && age <= MAX_AGE_S` rejects negative or overly old ages.

### Experiment with the range check

The goal is to see how one condition affects the overall Boolean result. Keep the robot Disabled and the working example's full guard intact.

1. Record the original mentor-approved range constants. With a stationary target at a valid distance, observe the distance and the validity indicator.
2. With mentor approval, temporarily narrow the accepted range using `MIN_RANGE_M` or `MAX_RANGE_M`. Do not widen the validated range, increase the age limit, or remove any checks.
3. Build and deploy while Disabled. Move the target within and outside the newly accepted interval and observe the indicator. A value can be valid according to the sensor yet rejected by our range condition.
4. Restore the original approved range, rebuild and deploy while Disabled; verify the complete validity guard again before continuing to motor-control lessons. Leave any actual sensor or communication validation pending if not tested.

#### Hints

- **Why did DistanceValid turn false?** — Any false condition in an AND expression makes the result false. The distance can look reasonable while the sensor's status, timestamp or accepted-range check rejects it.
- **How do I investigate stale data?** — Trace the age examples above or use mentor-approved diagnostic simulation. Never bypass the timing guard or disconnect live wiring.

## Get an error?

### Rev2mDistanceSensor or a method is missing

Verify the approved REV 2m Distance Sensor SDK version 2026.0.0 and imports with a mentor. Do not delete validity checks just to make the code build.

### The valid flag stays false

Check automatic mode, sensor enabled/valid status, the target, units and timestamp age. The library may temporarily report invalid data between measurements. Do not increase the allowed age/range or bypass validity checks without mentor validation.

## Ready to move on?

- I can explain why a numeric value alone cannot permit motion.
- The valid flag responds appropriately to good and invalid readings, or I identified a problem for my mentor before proceeding.

## Further reading

- [REV 2m Distance Sensor documentation](https://docs.revrobotics.com/rev-crossover-products/sensors/2m-distance)
- [REV 2m sensor Java library (2026)](https://github.com/REVrobotics/2m-Distance-Sensor/blob/v2026.0.0/Source/src/main/java/com/revrobotics/Rev2mDistanceSensor.java)
