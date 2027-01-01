---
id: "rd-reverse"
label: "RD-02"
objective: "rd"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station", "REV 2m Distance Sensor SDK 2026.0.0 / Rev2mDistanceSensor", "Legacy roboRIO I2C port", "Phoenix 6 TalonFX"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
gitReminder: ["before", "after"]
---

# Allow a deliberate reverse escape

## What you'll learn

Preserve a limited reverse request when valid front data shows an obstacle; recognize direction and turn limitations.

## Why we're learning this

A robot that stops when it approaches an obstacle should be able to back away deliberately. A front-facing sensor cannot guarantee the path behind or to the side is clear.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic
- REV 2m Distance Sensor (REV-31-1505) on mentor-verified roboRIO I2C port
- Mentor-approved tank chassis secured on rated supports, wheels clear of floor

## Remember from previous lessons

- [Use distance feedback in a tank-drive project](#rd-limit)
- [Mix forward and turn: arcade steering](#td-arcade)
- [Keep a noisy reading from repeatedly restarting motion](#rs-hysteresis)

## Steps in this lesson

### Choose the priorities

- Disconnected controller or invalid front data: no movement; center controls after recovery.
- Valid front data and close obstacle: no forward movement or turning, allow an approved slow reverse only after a deliberate centered-stick rearm.
- Valid reading outside the close region: scale positive forward movement. Suppress turning anywhere inside the slow-down region so a turn cannot defeat the forward limit.
- Reverse is limited, but a front sensor cannot check the rear. Driver and mentor must verify clearance.

After this training example, more advanced systems will handle geometry, side coverage, acceleration and different mechanisms. This is assistance, not guaranteed collision prevention.

### Remember forward permission separately

Add a field. This lets us require a centered driver request before restarting forward after a stop, while still allowing a deliberate reverse escape. In teleopInit() and teleopExit(), set forwardArmed = false next to driveArmed = false.

<!-- code: {"file": "Robot.java · fields", "copy": true, "highlights": [{"from": 1, "to": 1}]} -->
```java
private boolean forwardArmed = false;
```

### Choose a request based on direction

Replace teleopPeriodic() with this version. The reverse cap 0.25 is a fraction of the existing approved drive request; it is illustrative, not a safe default.

<!-- code: {"file": "Robot.java · teleopPeriodic()", "copy": false, "highlights": [{"from": 23, "to": 31}]} -->
```java
@Override
public void teleopPeriodic() {
    updateDistance();
    updateBlocked();
    double limit = forwardLimit();

    if (!controller.isConnected() || !distanceValid) {
        driveArmed = false;
        forwardArmed = false;
        drive(0.0, 0.0);
        return;
    }

    double forward = centered(-controller.getLeftY());
    double turn = centered(controller.getLeftX());
    if (forward == 0.0 && turn == 0.0) {
        driveArmed = true;
        forwardArmed = limit > 0.0;
    }
    if (limit <= 0.0) {
        forwardArmed = false;
        if (forward > 0.0 || turn != 0.0) {
            driveArmed = false;
        }
    }

    if (!driveArmed) {
        drive(0.0, 0.0);
    } else if (forward < 0.0) {
        drive(Math.max(-0.25, forward), 0.0);
    } else if (forwardArmed && limit > 0.0) {
        if (limit < 1.0) {
            turn = 0.0;
        }
        drive(forward * limit, turn);
    } else {
        drive(0.0, 0.0);
    }
}
```

#### Code explained

- **return;** — Ends this call early after neutral output when controller or sensor data is invalid.
- **Math.max(-0.25, forward)** — Choose the less-negative request; limits reverse intent rather than allowing the full range.
- **if (limit < 1.0)** — Suppress turning when the available forward fraction is below one.
- **forwardArmed** — The name of a Boolean flag requiring a centered input while forward is permitted before restarting after a full stop. A blocked forward or turn request also clears driveArmed; center before trying reverse.

### Predict then test on supports

Keep the supported-chassis checks from RD-01. Use a non-human test object and no floor travel in this lesson.

A real floor demonstration is optional and requires a separate mentor-approved procedure, clearance and physical stop capability. No student or bystander is a test target.

1. Build and deploy disabled with mentor approval. Verify range, stop/release distances, output limits and rear/side clearance assumptions.
2. With centered controls, enable briefly. Confirm forward is reduced/stopped with the near target and turning is suppressed.
3. Center controls and gently request reverse. Check both sides move in reverse, not turn. Center again.
4. Clear the target. Verify a held forward stick cannot restart forward after the stop until centered.
5. Confirm invalid sensor data or controller disconnect results in neutral, using an approved non-live-wiring test or simulation.
6. Disable and commit the version.

### Where this takes us

You have combined a physical sensor, live telemetry, Boolean conditions and drivetrain control. The same pattern is useful for mechanisms: read a sensor, decide which movements are allowed, and apply the decision to a driver or automatic request.

## Ready to move on?

- I can explain why forward and reverse are handled differently.
- I demonstrated or traced all close/clear/invalid cases and saved the assisted-drive project.
