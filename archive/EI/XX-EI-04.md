---
id: "ei-device"
label: "EI-04"
objective: "ei"
maintenance: {"profile": "roborio-2026", "dependencies": ["Phoenix 6 26.x", "Phoenix Tuner X", "Legacy roboRIO 2026"], "reviewed": "2026-12-31", "status": "draft; actual toolchain/bench validation pending"}
---

# Identify and manage devices in Phoenix Tuner X

## What you'll learn

Find a device, match its physical identity, and verify its assigned ID, bus and firmware.

## Why we're learning this

A correctly wired CAN device still needs the correct identifier and compatible software.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 Driver Station
- Elastic
- Mentor-approved training equipment
- Phoenix Tuner X
- Mentor-approved CAN device map

## Remember from previous lessons

- [Recognize CAN wiring and sensor ports](#ei-can)
- [Initialize the motor object](#mm-init)

## Steps in this lesson

### Find a device

1. After mentor inspection and approval, the mentor powers the secured practice board. Keep Driver Station Disabled; no motor outputs.
2. Open Phoenix Tuner X and connect to the approved training robot using the mentor's project/connection settings.
3. In the device list, locate the controller. Open device details and match the model, assigned CAN ID, bus, name and firmware version in the team device map.
4. Use the Identify/Blink feature if approved to match the on-screen device with the physical hardware. Observe from a safe distance.

![Phoenix Tuner X device list on the approved 2026 training rig.](EI-04-01.png)

### Record and configure only the assigned device

Use Tuner for identification and configuration, not motor actuation in this lesson. Motor current limits and inversion must match the team-approved configuration.

The CAN ID and bus in Java must identify the physical device. The name in Tuner helps humans recognize it; the Java variable name is separate.

1. Ask the mentor to provide an unused ID and confirm the bus, device model and verified firmware/library combination.
2. On the dedicated practice device only, with mentor approval and Driver Station Disabled, use the device's ID setting to assign the agreed ID. If configuration is already correct, record it instead. Never assign random IDs.
3. Check the device list again. If Tuner reports duplicate IDs, unexpected firmware or faults, stop and ask your mentor. Firmware updates and factory resets require mentor authorization; do not install a different season's firmware.
4. Record the approved ID, bus, firmware and device name in the project notes.

## Ready to move on?

- I can match one physical CAN device to Tuner X.
- I recorded the verified ID, bus and firmware and understand which value belongs in Java.

## Further reading

- [Phoenix Tuner X device list](https://v6.docs.ctr-electronics.com/en/stable/docs/tuner/device-list.html)
- [Device details and identification](https://v6.docs.ctr-electronics.com/en/stable/docs/tuner/device-details-page.html)
