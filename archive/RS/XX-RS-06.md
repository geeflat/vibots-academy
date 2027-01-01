---
id: "rs-hysteresis"
label: "RS-06"
objective: "rs"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station", "REV 2m Distance Sensor SDK 2026.0.0 / Rev2mDistanceSensor", "Legacy roboRIO I2C port"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
---

# Keep a noisy reading from repeatedly restarting motion

## What you'll learn

Use a remembered blocked flag and separate stop and release thresholds.

## Why we're learning this

Real readings fluctuate. If the reading bounces above and below the stop point, an output could repeatedly start and stop. We can remember that the robot is blocked until clearance is larger.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic
- REV 2m Distance Sensor (REV-31-1505) on mentor-verified roboRIO I2C port

## Remember from previous lessons

- [Reduce the request as the target gets closer](#rs-slow)
- [Decide whether a reading can be trusted](#rs-valid)
- [Understand Boolean values](#mc-boolean)
- [Remember a value between method calls](#oc-scope)
- [Create a helper method that performs an action](#oc-method)

## Steps in this lesson

### Choose two thresholds

[[hysteresis]] means using different thresholds depending on the current state. Our example blocks at 0.30 m and clears at 0.35 m. Within that gap, the previous state decides. These values are illustrative; the mentor must determine actual thresholds.

### Remember the blocked state

Add a Boolean field inside the Robot class. It starts blocked, so the first unknown reading cannot authorize movement.

<!-- code: {"file": "Robot.java · fields", "copy": true, "highlights": [{"from": 1, "to": 1}]} -->
```java
private boolean blocked = true;
```

### Update the flag before calculating the limit

Add this method outside other methods. It updates one decision each time the robot reads the sensor.

<!-- code: {"file": "Robot.java · new updateBlocked() method", "copy": true, "highlights": [{"from": 1, "to": 7}]} -->
```java
private void updateBlocked() {
    if (!distanceValid || distanceM <= 0.30) {
        blocked = true;
    } else if (distanceM >= 0.35) {
        blocked = false;
    }
}
```

#### Code explained

- **blocked = true** — Bad data or a close obstacle blocks forward motion.
- **blocked = false** — Only a valid reading above the release threshold clears the flag.
- **No final else** — Between the two thresholds, retain the previous value.

### Use the flag in the existing limit

In forwardLimit(), replace the first if condition with the following while keeping the rest of the method unchanged.

<!-- code: {"file": "Robot.java · first line of forwardLimit() body", "copy": false, "highlights": [{"from": 1, "to": 1}]} -->
```java
if (blocked || !distanceValid || distanceM <= 0.30) {
```

### Call the new method in order

Inside robotPeriodic(), add updateBlocked() immediately after updateDistance(), before publishing ForwardLimit_fraction.

<!-- code: {"file": "Robot.java · inside robotPeriodic()", "copy": true, "highlights": [{"from": 2, "to": 2}]} -->
```java
updateDistance();
updateBlocked();
distancePub.set(distanceM);
validPub.set(distanceValid);
forwardLimitPub.set(forwardLimit());
```

### Test the remembered state

This is not a braking or collision-prevention guarantee.

1. With outputs disabled, use a suitable test object and observe the dashboard.
2. Approach the stop threshold until the fraction is zero.
3. Move slightly back into the gap; predict whether the fraction remains zero.
4. Move above the release threshold. Record how the displayed fraction changes.
5. Retest invalid data. The blocked flag must remain conservative.

## Ready to move on?

- I can explain why one threshold is not always enough.
- I observed or traced the blocked state, including invalid data and the hysteresis gap.
