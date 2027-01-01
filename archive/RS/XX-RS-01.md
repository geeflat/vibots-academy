---
id: "rs-distance"
label: "RS-01"
objective: "rs"
maintenance: {"profile": "roborio-2026", "dependencies": ["WPILib 2026 NetworkTables (NT4) / TimedRobot", "Elastic (2026 WPILib tool)", "2026 Driver Station", "REV 2m Distance Sensor SDK 2026.0.0 / Rev2mDistanceSensor", "Legacy roboRIO I2C port"], "reviewed": "2026-12-31", "status": "draft; bench-validation-pending"}
gitReminder: ["before", "after"]
---

# Read a distance sensor

## What you'll learn

Identify the physical sensor, initialize its software object and read a distance in meters.

## Why we're learning this

A robot cannot react to an obstacle until it knows something about the world outside its motors.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 FRC Driver Station
- Xbox-compatible controller
- Elastic
- REV 2m Distance Sensor (REV-31-1505) on mentor-verified roboRIO I2C port

## Remember from previous lessons

- [Find a value in NetworkTables](#bd-topics)
- [Identify the right software for your hardware](#mm-hardware)
- [Initialize the motor object](#mm-init)

## Steps in this lesson

### Identify the actual sensor

Our training sensor is the REV 2m Distance Sensor (REV-31-1505), the same model our 2024 robot used to detect a Note. It measures how long reflected light takes to return. This is called time of flight.

This sensor uses I2C, a communication connection different from CAN. Identify the roboRIO I2C port with your mentor. There is no motor-style CAN ID to enter.

### Prepare the sensor-only project

1. Create a Java Timed Robot project named DistancePractice and initialize Git using WPILib 2026.
2. Ask the mentor to verify the stationary sensor, I2C port, electrical connections and sensor mounting with power disconnected when wiring.
3. Position a flat test object in its field of view. Keep motor outputs disabled. No motor calls are used in this lesson.

### Add the vendor library

Our approved training profile uses REV's 2026.0.0 distance sensor SDK, not the standard REVLib motor-controller dependency. School IT or a mentor should install the SDK's vendordeps and Maven files on the laptop in advance using the [REV 2026 installation instructions](https://github.com/REVrobotics/2m-Distance-Sensor/tree/v2026.0.0) and [release ZIP](https://github.com/REVrobotics/2m-Distance-Sensor/releases/tag/v2026.0.0).

1. In VS Code, open the WPILib command palette and choose Manage Vendor Libraries.
2. Choose Install new libraries (offline).
3. Select REV2mDistanceSensor and confirm. If the library is missing, ask a mentor to verify installation rather than trying a different season's SDK.
4. Build the project to verify the dependency.

### Import the sensor class

Add these imports alongside the existing ones.

<!-- code: {"file": "Robot.java · imports", "copy": true, "highlights": [{"from": 1, "to": 3}]} -->
```java
import com.revrobotics.Rev2mDistanceSensor;
import com.revrobotics.Rev2mDistanceSensor.Port;
import com.revrobotics.Rev2mDistanceSensor.Unit;
```

### Create the sensor object

Add this field inside the Robot class, outside all methods. Our example uses the onboard I2C port, as in the 2024 robot. Use the mentor-verified port on the actual rig.

<!-- code: {"file": "Robot.java · fields", "copy": false, "highlights": [{"from": 1, "to": 1}]} -->
```java
private Rev2mDistanceSensor distanceSensor = new Rev2mDistanceSensor(Port.kOnboard);
```

#### Code explained

- **Rev2mDistanceSensor** — Class for this particular physical device.
- **distanceSensor** — The name of the variable referring to our distance sensor object.
- **Port.kOnboard** — Selects the onboard I2C port. If the approved setup uses the MXP I2C connection, use `Port.kMXP` instead.

### Start automatic measurements

Inside the existing `robotInit()` method, add the following statement (create the method once if it is absent). We only start measurements once; the library updates the reading in the background.

<!-- code: {"file": "Robot.java · inside robotInit()", "copy": true, "highlights": [{"from": 1, "to": 1}]} -->
```java
distanceSensor.setAutomaticMode(true);
```

#### Code explained

- **setAutomaticMode(true)** — Tells the SDK to collect new measurements continuously. It is not a motor enable command.

### Read the value

Inside the empty `robotPeriodic()` method, add this line. We explicitly ask for millimeters because the default `getRange()` unit is inches. Divide by 1000 to convert to meters for the rest of our sensor lessons.

<!-- code: {"file": "Robot.java · inside robotPeriodic()", "copy": true, "highlights": [{"from": 1, "to": 1}]} -->
```java
double distanceM = distanceSensor.getRange(Unit.kMillimeters) / 1000.0;
```

#### Code explained

- **getRange(Unit.kMillimeters)** — Reads the latest cached distance as a number, in millimeters.
- **/ 1000.0** — Converts the value into meters.
- **distanceM** — The name of the variable holding our distance reading in meters. It may be invalid; the next lessons show how to recognize that.

### Recognize the unit

A [[measurement]] combines a number and unit. One meter equals 100 centimeters or 1000 millimeters. A sensor pointed at a target 40 centimeters away should report approximately 0.40 m under suitable conditions. Range, material, alignment and sensor health affect readings. We will look at the actual value next.

## Get an error?

### Rev2mDistanceSensor is not recognized

Ask your mentor to verify that the REV distance sensor SDK 2026.0.0 was installed and selected offline, and check the imports. The sensor-specific native library is for the legacy roboRIO; validate readings on that hardware, not desktop simulation.

## Ready to move on?

- I identified the sensor, its library and verified I2C port.
- My project builds and I can identify the distance reading and unit.

## Further reading

- [REV 2m Distance Sensor documentation](https://docs.revrobotics.com/rev-crossover-products/sensors/2m-distance)
- [REV 2m sensor Java library (2026)](https://github.com/REVrobotics/2m-Distance-Sensor/blob/v2026.0.0/Source/src/main/java/com/revrobotics/Rev2mDistanceSensor.java)
- [REV 2026 SDK installation](https://github.com/REVrobotics/2m-Distance-Sensor/tree/v2026.0.0)
- [Our 2024 intake sensor example](https://github.com/5167ViBots/2024CompBot/blob/dev/src/main/java/frc/robot/subsystems/IntakeSubsystem.java#L25-L38)
