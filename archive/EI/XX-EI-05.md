---
id: "ei-verify"
label: "EI-05"
objective: "ei"
maintenance: {"profile": "roborio-2026", "dependencies": ["Phoenix 6 26.x", "WPILib 2026", "Phoenix Tuner X"], "reviewed": "2026-12-31", "status": "draft; actual toolchain/bench validation pending"}
---

# Verify a wired device in robot code

## What you'll learn

Connect the verified hardware identity to the correct library and existing program.

## Why we're learning this

A device appearing in Tuner does not yet prove that our program can communicate with it.

## Tools you'll use

- WPILib VS Code (2026)
- 2026 Driver Station
- Elastic
- Mentor-approved training equipment
- Phoenix Tuner X

## Remember from previous lessons

- [Identify and manage devices in Phoenix Tuner X](#ei-device)
- [Initialize the motor object](#mm-init)
- [Build and deploy your motor program](#mm-deploy)

## Steps in this lesson

### Compare hardware and code

Open the known working motor practice project. Locate the TalonFX initialization statement and its configured CAN ID. Compare it with the mentor's device map. If the robot has multiple CAN buses, use the mentor-approved bus selection and the correct library configuration; do not assume a default bus works everywhere.

### Verify without unnecessary motion

1. Confirm that the project uses the approved 2026 WPILib and Phoenix 6 versions.
2. Ask your mentor to inspect the wiring, CAN identity and program before deployment. Keep Driver Station Disabled.
3. Build and deploy the verified project while Disabled. Check robot code status and the console for communication errors.
4. Check the device in Tuner X. If a motion test is needed, use the already approved MM/MC procedure on the secured unloaded rig with mentor supervision. Do not enable simply to fix a communication fault.
5. If a device is missing, check the recorded ID, bus, firmware and power status with your mentor. Disable and disconnect power before inspecting physical wiring.
6. Leave the robot Disabled. Commit the working device map and project changes if applicable.

## Ready to move on?

- I can match the verified hardware to its Java initialization.
- I can distinguish a communication/configuration problem from an ordinary code build error.

## Further reading

- [Phoenix Tuner X device list](https://v6.docs.ctr-electronics.com/en/stable/docs/tuner/device-list.html)
- [WPILib 2026 wiring guide](https://docs.wpilib.org/en/2026/docs/zero-to-robot/step-1/intro-to-frc-robot-wiring.html)
