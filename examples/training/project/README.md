# Vi-Bots training robot — first-year Section 2

**Development candidate. Do not deploy to a physical robot until a mentor has validated the actual project, hardware, and exercise.** This is a standalone Java TimedRobot project for the legacy 2026 roboRIO training equipment. It is not the competition project and has no command-based scheduler, swerve, vision, PathPlanner, or season-specific mechanisms.

Students first make their own basic tank program. Then they create a personal repository from the approved training template, clone that copy, and use this project to practice small changes. No merges into the mentor's master are required.

## What to open

| File | Purpose |
| --- | --- |
| `src/main/java/frc/robot/Robot.java` | Start here: controller input, dashboard readings and the simple tank driving logic. |
| `Constants.java` | Named settings: student threshold; mentor-only rig configuration. |
| `TrainingHardware.java` | Mentor support code: connect devices, read sensors and encoders, limit output and simulate practice values. |
| `TrainingDashboard.java` | Mentor support code: publish named readings to Elastic. |
| `TrainingMath.java` | Small tested output-limiting helper. |
| `src/test/java/frc/robot/TrainingMathTest.java` | Unit tests for the pure helper. |

All Java paths above except the test are under `src/main/java/frc/robot/`. The normal WPILib Main.java and Gradle files are also included.

## Start on a laptop, no robot needed

1. Open this exact project folder in the **2026** WPILib VS Code installation (Java 17). The project pins WPILib/GradleRIO 2026.2.1, Phoenix 6 26.3.1, and REV 2m Distance Sensor 2026.0.0. Ask a mentor if the installed version differs.
2. For REV's 2m sensor, the mentor must install the official 2026 SDK and its Maven artifacts per the [REV installation instructions](https://github.com/REVrobotics/2m-Distance-Sensor/tree/v2026.0.0). The native sensor is only used on a real roboRIO; it is never instantiated during desktop simulation. The official 2026.0.0 Java JAR targets Java 21 (class file 65), which cannot be compiled by the WPILib 2026 JDK 17 (class file 61). Until a compatible upstream release is available, the project compiles the unchanged BSD-licensed Java source from the v2026.0.0 tag under vendor-src/rev2m-java17, with the original 2026 JNI dependency retained. Do not replace or update the project’s modified REV2mDistanceSensor.json from the dependency manager; its Java dependency list is intentionally empty. The installed system-wide SDK files need not be changed.
3. Use WPILib's Build Robot Code command (or run `gradlew.bat build` on Windows). Run the unit tests with `gradlew.bat test` (or `./gradlew test` on Linux/macOS). Dependency downloads may be needed on the first build.
4. Use WPILib's Simulate Robot Code command (or `gradlew.bat simulateJava`). In the simulation GUI, configure an Xbox-compatible joystick in slot 0. Use keyboard/gamepad simulation as appropriate.
5. Open Elastic on the local machine; connect to the local NT4 server (localhost / 127.0.0.1). Inspect the `Training` table. Do not connect to or deploy to a physical robot for this exercise.

The simulator produces intentionally simple **synthetic** readings. With a connected joystick, the right trigger represents distance from 0.20–1.00 m. With simulated teleop enabled and A held, left joystick movement requests a bounded synthetic encoder velocity and changes synthetic position. Releasing A, disconnecting the controller or disabling stops the simulated movement. These values are for learning dashboard and code relationships, not for PID tuning, physics predictions or validating real motor/sensor behavior. The Simulation indicator distinguishes synthetic readings.

## First student exercises

1. In Elastic, add a numeric widget for `Velocity_rps` and a Boolean widget for `AHeld`. Change the controller input and observe the widgets.
2. Find the dashboard section in Robot.java. Add a line that publishes the right joystick value:

   ```java
   double rightJoystick = 0.0;
   if (connected) {
       rightJoystick = -controller.getRightY();
   }
   dashboard.number("RightJoystick", rightJoystick);
   ```

   Build, run simulation, and add the new topic to Elastic. Try moving the joystick.
3. Publish centimeters in addition to meters:

   ```java
   dashboard.number("Distance_cm", distanceM * 100.0);
   ```

   Keep DistanceValid visible; an invalid zero does not represent a real zero-distance reading.
4. Change only the named NEAR_DISTANCE_M display threshold in Constants.java and see when ObjectNear changes. Do not remove the validity check or use ObjectNear to authorize movement.
5. Commit and push your work to your own repository.

No need to construct publishers, write a sensor driver, or implement encoder validation today. Those are later lessons. The real electrical/cabling exercise can inspect the declarations and initializations in TrainingHardware.java.

## Elastic telemetry contract

All topics are under `/Training/`; configure read-only widgets. A mentor-exported actual Elastic layout is still pending.

| Topic | Type | Meaning |
| --- | --- | --- |
| ControllerConnected | Boolean | Driver controller is connected |
| AHeld | Boolean | Connected controller's A button is held |
| RequestedOutput | Number | Signed left stick request, not actual output |
| Distance_m | Number | Distance in meters; valid only with DistanceValid |
| DistanceValid | Boolean | Distance reading passes diagnostic checks |
| ObjectNear | Boolean | Valid distance is below/equal to display threshold; not a safety interlock |
| Position_rot | Number | Configured mechanism feedback position in rotations; simulated position on desktop |
| Velocity_rps | Number | Configured feedback velocity (rotations/s); simulated approximation on desktop |
| EncoderValid | Boolean | Signal status + finite-value check; not a complete freshness guard |
| Simulation | Boolean | Desktop synthetic data, not a physical robot |
| DriveReady | Boolean | In desktop mode, simulator available; on hardware, configured tank output gate only, not a safety certification |

## Mentor: preparing a real rig

- The default real-hardware configuration is UNCONFIGURED, no distance sensor, no valid CAN IDs, zero allowed tank output and movement disabled. Leave it that way until the physical rig is documented. Never run this on the competition robot.
- Inventory and trace actual equipment. The sample assumes a single Talon FX per tank side, a Talon FX integrated rotor sensor for motor/pointer board feedback, and an optional REV 2m I2C sensor. Adapt only to verified actual configurations, and maintain a distinct profile for each rig. The pointer and motor boards are read-only in this project; active position control belongs to a later verified project.
- With battery disconnected, inspect actual wiring, guarding, protection and clearances; verify IDs, bus, I2C port, feedback reference/ratio, inversion and current limits. Do not assign example IDs or settings by guessing.
- Confirm software and firmware versions in Tuner X. Configure the approved physical profile in Constants.java. Use only the mentor-approved hardware/network and verify the correct robot before deployment while Driver Station is Disabled. Do not enable simply to resolve a diagnostic fault.
- On the secured tank chassis, wheels clear of the floor, separately verify direction, current limits and stop behavior before authorizing a bounded output. Only then set MAX_TANK_OUTPUT and ALLOW_TANK_MOVEMENT for the verified tank profile. Check enable/disable, disconnect, release A, and mode transitions under mentor supervision. The software gate is not a substitute for physical safeguards.
- Test feedback values with real measured distances and known positions. Check invalid/disconnected cases. The diagnostic checks are not safety-rated and must not directly enable motion.
- Export the verified Elastic layout, collect actual screenshots, and create a separate mentor-owned GitHub template project from this folder. Students use their own template copies. Do not link this candidate as the released template until the mentor signs off.
- Recheck all project and firmware versions for 2027 Systemcore; the REV 2026 native dependency is for linuxathena only.

## Provenance

Base GradleRIO build, wrapper scripts/JAR, VS Code and Main.java scaffold adapted from the manufacturer's [2026 Phoenix6 Java ArcadeDrive example](https://github.com/CrossTheRoadElec/Phoenix6-Examples/tree/main/java/ArcadeDrive). Retained WPILib BSD license in WPILib-License.md. Phoenix vendordep is from that example (26.3.1). REV vendordep is adapted from the [official v2026.0.0 file](https://github.com/REVrobotics/2m-Distance-Sensor/blob/v2026.0.0/Source/vendordeps/REV2mDistanceSensor.json). Team number is changed to 5167; robot and training support classes are original training code. No season-specific competition source was copied. The 2026 versions are pinned intentionally for reproducibility, not automatically updated to the latest season.

## Validation status (January 1, 2027)

- Gradle wrapper archive and vendor JSON inspected.
- Pure TrainingMath function compiled with local Java 21 compiler targeting Java 17 syntax/bytecode; 4,001 signed input cases and invalid/locked inputs passed an independent smoke check. JUnit tests included for the full project.
- Full Gradle build/test could not start: the development environment cannot reach services.gradle.org to download Gradle 8.11 and does not have the FRC dependencies cached. Compile against the actual 2026 WPILib installation before using the project.
- Desktop simulator, actual Elastic layout, hardware and robot deployment are not yet tested.

### Java 17 compatibility repair (January 1, 2027)

Mentor's actual WPILib build found the REV 2026.0.0 Java jar was class version 65.0 (Java 21) rather than 61.0 (Java 17). The original Java source files and both upstream license files are now included in vendor-src/rev2m-java17 and compiled with the project's existing Java 17 settings. The vendordep Java artifact is omitted; the native 2026 driver remains unchanged. This is a project-local workaround, not an official vendor-published rebuild. Retry Build Robot Code, then test simulation and real sensor operation separately. No desktop or roboRIO validation yet.
