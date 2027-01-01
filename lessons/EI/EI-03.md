---
id: "ei-can"
label: "EI-03"
objective: "ei"
maintenance: {"profile": "roborio-2026", "dependencies": ["Legacy roboRIO CAN and I2C"], "reviewed": "2026-12-31", "status": "draft; actual toolchain/bench validation pending"}
---

# Recognize CAN wiring and sensor ports

## What you'll learn

Identify CAN bus topology, termination and non-CAN sensor connections.

## Why we're learning this

The program must communicate with the intended device, not merely power it.

## Tools you'll use

- Mentor-approved de-energized electrical practice board
- Team wiring diagram and assigned tools
- Mentor supervision

## Remember from previous lessons

- [Inspect and connect an approved power branch](#ei-power)
- [Initialize the motor object](#mm-init)

## Steps in this lesson

### Find the CAN bus

CAN carries messages between connected devices. On the legacy training board, follow the two-wire chain using the official wiring diagram. CAN High and CAN Low must match device labels; yellow and green are common colors. A conventional FRC CAN bus has termination at both ends. Verify the actual termination on the drawing with the mentor.

### Practice an approved connection

1. With the battery disconnected and board verified de-energized, identify the mentor-designated CAN connectors and wire pair.
2. Connect or inspect the supplied practice CAN link according to the assigned wiring diagram. Preserve the existing topology and termination; do not rearrange the live competition robot.
3. Have the mentor inspect the link before any power is connected.

### Recognize a different sensor connection

The REV 2m sensor uses an I2C port on the legacy roboRIO, not a motor-style CAN ID. Digital inputs and analog inputs are other kinds of connections. Match the device documentation and approved port; never assume similar-looking plugs are compatible.

## Ready to move on?

- I can identify CAN High/Low and the ends of the assigned bus.
- I can explain why I2C sensors do not use motor-controller CAN IDs.

## Further reading

- [WPILib 2026 CAN wiring basics](https://docs.wpilib.org/en/2026/docs/hardware/hardware-basics/can-wiring-basics.html)
- [WPILib 2026 control system hardware](https://docs.wpilib.org/en/2026/docs/controls-overviews/control-system-hardware.html)
