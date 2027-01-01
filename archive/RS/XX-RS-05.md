---
id: "rs-slow"
label: "RS-05"
objective: "rs"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station", "REV 2m Distance Sensor SDK 2026.0.0 / Rev2mDistanceSensor", "Legacy roboRIO I2C port"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
---

# Reduce the request as the target gets closer

## What you'll learn

Use a proportion between a stop distance and a slow-down distance.

## Why we're learning this

Stopping suddenly at one distance is less useful than slowing the requested output as an obstacle approaches. We can calculate a number between zero and one.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic
- REV 2m Distance Sensor (REV-31-1505) on mentor-verified roboRIO I2C port

## Remember from previous lessons

- [Stop a motor request at a distance threshold](#rs-threshold)
- [Use joystick position as motor output](#mc-proportional)
- [Use comparisons to make decisions](#mc-relational)

## Steps in this lesson

### Map distance to an allowed fraction

For illustration, the stop point is 0.30 m and the slow-down point is 0.70 m. Both need bench verification and do not represent a measured stopping distance. Compare these cases:

#### Elements explained

- **0.30 m or closer** — 0.0 — no forward request.
- **0.50 m** — 0.5 — half of the approved request.
- **0.70 m or farther (valid)** — 1.0 — full approved request.
- **Invalid** — 0.0 — no forward request.

### Replace the helper

Replace the complete forwardLimit() method. Within the transition region the calculation divides the distance above the stop point by the width of the region.

<!-- code: {"file": "Robot.java · forwardLimit()", "copy": false, "highlights": [{"from": 6, "to": 8}]} -->
```java
private double forwardLimit() {
    if (!distanceValid || distanceM <= 0.30) {
        return 0.0;
    } else if (distanceM >= 0.70) {
        return 1.0;
    } else {
        return (distanceM - 0.30) / (0.70 - 0.30);
    }
}
```

#### Code explained

- **distanceM - 0.30** — Distance above the stop point.
- **0.70 - 0.30** — Width of the slow-down region.
- **return** — The resulting fraction limits a requested output, not actual speed.

### Predict and observe

1. Keep outputs disabled and build/deploy.
2. In Elastic compare distance, validity and the allowed fraction as you move the object.
3. Try predicting the fraction for another known distance. Check the example math on paper.
4. With mentor approval, try changing the slow-down point, keeping it greater than the stop point and inside the validated range.

## Ready to move on?

- I can explain how the fraction is calculated.
- I observed a gradual change in the allowed fraction and zero on invalid/close data.
