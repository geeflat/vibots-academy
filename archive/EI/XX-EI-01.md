---
id: "ei-hardware"
label: "EI-01"
objective: "ei"
maintenance: {"profile": "roborio-2026", "dependencies": ["Legacy roboRIO electrical hardware"], "reviewed": "2026-12-31", "status": "draft; actual toolchain/bench validation pending"}
---

# Identify the robot electrical system

## What you'll learn

Recognize the hardware that supplies power and moves information.

## Why we're learning this

Before connecting a new motor or sensor, we need to know which device it connects to.

## Tools you'll use

- Mentor-approved de-energized electrical practice board
- Team wiring diagram and assigned tools
- Mentor supervision

## Remember from previous lessons

- [Identify the right software for your hardware](#mm-hardware)
- [Initialize the motor object](#mm-init)

## Steps in this lesson

### Trace power and communication

On the disconnected practice board, use the team wiring diagram to identify each component.

- Battery and main breaker: supply and disconnect robot power.
- Power distribution board: distributes protected branch power.
- roboRIO: runs robot code and communicates with devices.
- Radio: communicates with Driver Station over the approved network.
- Motor controller: receives a request and drives a motor.
- Sensors: supply measurements to the controller or roboRIO.

A power connection supplies electrical energy. CAN, I2C, Ethernet and other signal connections carry information. Some devices require both.

![Actual de-energized training board showing the battery connection, breaker, power distribution, robot controller, motor controller and communication wiring.](EI-01-01.png)

### Identify the path for one motor

Do not disconnect or attach wiring on a powered robot. Driver Station Disable is not electrical isolation.

1. With the battery physically disconnected and the mentor confirming the board is de-energized, point to the motor controller and its power branch.
2. Follow its communication connection on the diagram.
3. Identify the hardware model so you can select the right library and device identifier.

## Ready to move on?

- I can identify the main electrical components.
- I can distinguish a power connection from a communication connection.

## Further reading

- [2026 control system hardware](https://docs.wpilib.org/en/2026/docs/controls-overviews/control-system-hardware.html)
- [2026 wiring guide](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html)
