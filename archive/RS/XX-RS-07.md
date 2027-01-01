---
id: "rs-motor"
label: "RS-07"
objective: "rs"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station", "REV 2m Distance Sensor SDK 2026.0.0 / Rev2mDistanceSensor", "Legacy roboRIO I2C port", "Phoenix 6 TalonFX"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
gitReminder: ["before", "after"]
---

# Let the sensor limit a motor request

## What you'll learn

Combine the driver’s button request with the allowed fraction.

## Why we're learning this

We have developed the decision on a disabled rig first. Now we can apply it to an actual motor, with the operator still in control.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic
- REV 2m Distance Sensor (REV-31-1505) on mentor-verified roboRIO I2C port
- Mentor-approved unloaded Talon FX motor training rig

## Remember from previous lessons

- [Keep a noisy reading from repeatedly restarting motion](#rs-hysteresis)
- [Reduce the request as the target gets closer](#rs-slow)
- [Run a motor while a button is held](#mc-else)
- [Initialize the motor object](#mm-init)
- [Make your motor move](#mm-test)

## Steps in this lesson

### Prepare the motor and controller

1. Keep the robot disabled. Ask a mentor to confirm the sensor guard tests passed, the actual stop/release/slow distances, and hardware approvals.
2. Add the motor and controller imports, fields and constructor setup from MC (names motor and controller). Use the verified IDs and assigned USB slot.
3. Keep the REV distance sensor fields, startup code and helpers; use only the mentor-approved output. The example 0.10 is not a safe default.

### Remember release-to-arm

Add this field in Robot. A release after enable, disconnect or an invalid/blocked reading is required before the next motor action.

<!-- code: {"file": "Robot.java · fields", "copy": true, "highlights": [{"from": 1, "to": 1}]} -->
```java
private boolean motorArmed = false;
```

### Reset on entry

Add or replace teleopInit().

<!-- code: {"file": "Robot.java · teleopInit()", "copy": true, "highlights": [{"from": 1, "to": 6}]} -->
```java
@Override
public void teleopInit() {
    motorArmed = false;
    blocked = true;
    motor.stopMotor();
}
```

### Clear output on exit

Add or replace teleopExit().

<!-- code: {"file": "Robot.java · teleopExit()", "copy": true, "highlights": [{"from": 1, "to": 5}]} -->
```java
@Override
public void teleopExit() {
    motorArmed = false;
    motor.stopMotor();
}
```

### Combine request with permission

Add or replace teleopPeriodic(). Update the sensor before making the motor decision; robotPeriodic() continues to update and show the diagnostic fields while disabled as before. Calling update again here is deliberate so the decision does not rely on the preceding dashboard cycle.

<!-- code: {"file": "Robot.java · teleopPeriodic()", "copy": false, "highlights": [{"from": 6, "to": 15}]} -->
```java
@Override
public void teleopPeriodic() {
    updateDistance();
    updateBlocked();
    double limit = forwardLimit();

    if (!controller.isConnected() || limit <= 0.0) {
        motorArmed = false;
        motor.stopMotor();
    } else if (!controller.getAButton()) {
        motorArmed = true;
        motor.stopMotor();
    } else if (motorArmed) {
        motor.set(0.10 * limit);
    } else {
        motor.stopMotor();
    }
}
```

#### Code explained

- **0.10 * limit** — The approved maximum multiplied by the distance-based fraction.
- **motorArmed** — The name of a Boolean flag requiring an observed release while movement is permitted. After an obstacle clears, holding A alone cannot restart the motor.
- **stopMotor()** — Requests neutral in every other case.

### Test safely on the stationary rig

Motor motion is optional until all hardware checks pass. Only use a mentor-approved securely mounted unloaded motor, clear area, verified measured limits and accessible cutoff. Keep hands, clothing and loose objects clear. Do not stand in the sensor’s path as the test obstacle.

If no suitable sensor is available, build and discuss the behavior with the mentor using the disabled dashboard tests; mark actual hardware validation pending.

1. Keep disabled while building and deploying; have a mentor inspect the code and verify the validated distances and output/current limits.
2. With the flat test target at a known valid distance and A released, enable Teleop briefly under supervision.
3. Hold A while the mentor positions the target using a safe setup away from moving parts. Observe slower requests and neutral at the threshold.
4. Confirm releasing A stops requests. Confirm after a blocked reading, clearing the target while A remains held does not restart the motor. Release A before starting again.
5. Disable immediately on unexpected behavior and at the end. Do not approach until motion stops and the rig is safe.

## Ready to move on?

- I can explain requested output versus allowed output.
- I can demonstrate the stopped/slowed request behavior on an approved rig or explain it with the disabled dashboard, with hardware testing still pending if unavailable.
