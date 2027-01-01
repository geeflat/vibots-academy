---
id: "rd-limit"
label: "RD-01"
objective: "rd"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station", "REV 2m Distance Sensor SDK 2026.0.0 / Rev2mDistanceSensor", "Legacy roboRIO I2C port", "Phoenix 6 TalonFX"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
gitReminder: ["before", "after"]
---

# Use distance feedback in a tank-drive project

## What you'll learn

Reuse the sensor reader and conditionally limit forward and turn requests.

## Why we're learning this

The stationary motor project already calculates permission. Now we can add that same logic to a drivetrain without rewriting the drive calculations.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic
- REV 2m Distance Sensor (REV-31-1505) on mentor-verified roboRIO I2C port
- Mentor-approved tank chassis secured on rated supports, wheels clear of floor

## Remember from previous lessons

- [Let the sensor limit a motor request](#rs-motor)
- [Organize drive code into reusable methods](#td-methods)
- [Make positive output mean forward](#td-inversion)

## Steps in this lesson

### Combine the two working examples

1. Create a new practice copy of the tested TankDrive project; do not change the competition program or the original practice project.
2. With the robot disabled, add the approved REV 2m Distance Sensor SDK to the new project as in [Read a distance sensor](#rs-distance). Copy the sensor-specific imports, fields and `updateDistance()`, `updateBlocked()` and `forwardLimit()` helpers from DistancePractice. Do not copy the single motor, controller, motorArmed or single-motor Teleop methods. Keep your existing drive() and centered() helpers and verified motor IDs.
3. Copy the sensor startup statement `distanceSensor.setAutomaticMode(true);` into the existing `robotInit()` (create the method once if absent). Copy the sensor telemetry publishers and `robotPeriodic()` calls from DistancePractice; do not create duplicate publishers or methods. Verify the I2C port for the new rig.
4. Ask your mentor to verify safe sensor mounting, front direction and field of view. The sensor must be on the stationary supported chassis. Confirm the sensor measurement and validity on Elastic before enabling any motor.

### Start with forward-only assistance

For this first demonstration, permit straight movement only. Do not turn or reverse yet. Use the existing centered() helper and drive() helper. The direction of the reverse escape comes next.

### Require centered controls after mode entry

Add a new field next to other fields.

<!-- code: {"file": "Robot.java · fields", "copy": true, "highlights": [{"from": 1, "to": 1}]} -->
```java
private boolean driveArmed = false;
```

### Reset the permission on Teleop entry

Add or replace teleopInit(). Keep the existing teleopExit() neutral requests for both motors; also set driveArmed = false there.

<!-- code: {"file": "Robot.java · teleopInit()", "copy": true, "highlights": [{"from": 1, "to": 7}]} -->
```java
@Override
public void teleopInit() {
    driveArmed = false;
    blocked = true;
    leftMotor.stopMotor();
    rightMotor.stopMotor();
}
```

### Limit forward before driving

Replace teleopPeriodic(), leaving the existing drive() calculation and limits unchanged. Use the updated sensor values before deciding.

<!-- code: {"file": "Robot.java · teleopPeriodic()", "copy": false, "highlights": [{"from": 1, "to": 22}]} -->
```java
@Override
public void teleopPeriodic() {
    updateDistance();
    updateBlocked();
    double limit = forwardLimit();

    if (!controller.isConnected() || limit <= 0.0) {
        driveArmed = false;
        drive(0.0, 0.0);
    } else {
        double forward = centered(-controller.getLeftY());
        double turn = centered(controller.getLeftX());
        if (forward == 0.0 && turn == 0.0) {
            driveArmed = true;
        }
        if (driveArmed) {
            drive(Math.max(0.0, forward) * limit, 0.0);
        } else {
            drive(0.0, 0.0);
        }
    }
}
```

#### Code explained

- **Math.max(0.0, forward)** — For now ignores negative values. Positive is robot-forward after verified motor inversion.
- **limit** — The name of the local variable holding the fraction that scales down forward intent. The existing drive helper also shapes it and applies the motor-output ceiling.
- **drive(..., 0.0)** — Requests no turn; avoids driving one wheel forward while the obstacle blocks motion.

### Test on supports only

Keep the chassis secured on suitable rated supports with all wheels clear of the floor. Use a flat test target, never a person. Confirm the validated distance limits, hardware cutoff, current and output limits, wheel direction and clear test area with a mentor. Do not test this lesson on the floor.

1. Build and deploy while disabled.
2. Confirm the dashboard shows valid measurements and the correct forward-limit response.
3. With sticks centered, enable briefly under mentor supervision. Try a forward request at valid distance, then while the mentor safely positions the target in the slow/stop regions.
4. Confirm both sides request zero at close or invalid reading, and clearing the target while the stick is held does not restart movement.
5. Disable and save your progress.

## Ready to move on?

- I integrated the sensor functions without replacing the existing drive math.
- I verified or explained straight-forward requests and stop behavior on the supported chassis.
