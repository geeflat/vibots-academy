# Shared TimedRobot training project — draft source, not a released template

**Standalone candidate:** [project/](project/) contains the complete 2026 GradleRIO project scaffold, student-facing Robot.java, mentor helpers, vendor dependencies, simulation practice, and a validation checklist. It replaces this older draft only after successful mentor testing; existing Academy excerpts still refer to the original source below.

This source consolidates the three earlier read-only examples (retained in examples/stage2). Students first build their own tank program, then use a personal repository created from the mentor's dedicated training template. Do not give students write access to the master or require merges back into it.

## Mentor release checklist

- Create a full WPILib 2026 Java Timed Robot project, with Gradle wrapper and the installed, checked Phoenix 6 26.x and REV 2m 2026.0.0 vendor dependencies. Add this Robot.java; validate the APIs by building with the actual toolchain. No new GitHub repository has been created by this draft.
- Configure each physical rig separately. All USE flags, ALLOW_TANK_MOVEMENT and MAX_OUTPUT default to false/zero. The pointer is read-only and no automatic movement is implemented. Do not enable motor outputs on the bench until mentor verification of hardware, IDs, bus, polarity/inversion, current/output limits, guarding, clearance, E-stop and code. Verify joystick controls, stop behavior and mode transitions on the secured chassis, starting with wheels clear of the floor. For the sensor, verify the actual I2C port and known distances.
- Adapt the source to the actual equipment: the example assumes one Talon FX per tank side and the native roboRIO CAN bus. Never load a tank configuration on a mechanism board. Keep the mechanism fixed and guarded; position control comes later. Motor sensor units are configured feedback units; document the reference and gear ratio.
- Create a read-only Elastic layout using the Training table topics below, verify on real hardware and export the actual layout. Do not invent dashboard files or screenshots. Include the tested layout and diagram, device map, versions and board configuration in the full training project.
- Publish the approved full project as a separate GitHub template; give students its URL, choose approved visibility and invite mentors to personal repositories where appropriate. A template copy does not automatically receive upstream template changes.
- For the 2027 controller/library migration, validate the complete project, REV native library availability, wiring, dashboard and toolchain before changing the training profile.

## Telemetry contract for Elastic

| Topic (under /Training) | Type | Meaning |
| --- | --- | --- |
| ControllerConnected | Boolean | Controller connected |
| AHeld | Boolean | A held and controller connected |
| RequestedOutput | Number | Signed left joystick request, not measured output |
| Distance_m | Number | Sensor distance in meters; interpret with DistanceValid |
| DistanceValid | Boolean | Diagnostic guard passed |
| ObjectNear | Boolean | Valid distance at or below diagnostic threshold, not a safety interlock |
| Position_rot | Number | Configured feedback position in rotations |
| Velocity_rps | Number | Configured feedback velocity in rotations/s |
| EncoderValid | Boolean | Signal status and finite-value check, not a complete freshness check |

Missing hardware reports false validity. Never treat a zero or false value as evidence of safe clearance. Add an optional velocity/position trend graph for later tuning; the dashboard must not send commands or modify calibration during the first-year read-only lessons.
