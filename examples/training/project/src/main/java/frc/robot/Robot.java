package frc.robot;

import edu.wpi.first.wpilibj.TimedRobot;
import edu.wpi.first.wpilibj.XboxController;

/** Start here. This is the file students will change in Section 2. */
public class Robot extends TimedRobot {
    private final XboxController controller = new XboxController(Constants.CONTROLLER_PORT);
    private final TrainingHardware hardware = new TrainingHardware();
    private final TrainingDashboard dashboard = new TrainingDashboard();

    @Override
    public void robotInit() {
        hardware.initialize();
    }

    @Override
    public void robotPeriodic() {
        boolean connected = controller.isConnected();
        double requestedOutput = 0.0;
        double simulationDistanceInput = 0.0;
        if (connected) {
            requestedOutput = -controller.getLeftY();
            simulationDistanceInput = controller.getRightTriggerAxis();
        }
        hardware.updateFeedback(connected, simulationDistanceInput);

        // Controller feedback
        dashboard.flag("ControllerConnected", connected);
        dashboard.flag("AHeld", connected && controller.getAButton());
        dashboard.number("RequestedOutput", requestedOutput);

        // Distance feedback
        double distanceM = hardware.distanceMeters();
        boolean distanceValid = hardware.distanceValid();
        dashboard.number("Distance_m", distanceM);
        dashboard.flag("DistanceValid", distanceValid);
        dashboard.flag("ObjectNear", distanceValid && distanceM <= Constants.NEAR_DISTANCE_M);

        // Integrated motor encoder feedback
        dashboard.number("Position_rot", hardware.positionRotations());
        dashboard.number("Velocity_rps", hardware.velocityRotationsPerSecond());
        dashboard.flag("EncoderValid", hardware.encoderValid());

        // Additional dashboard readings can be added here.
        dashboard.flag("Simulation", hardware.isSimulation());
        dashboard.flag("DriveReady", hardware.driveReady());
    }

    @Override
    public void teleopPeriodic() {
        if (controller.isConnected() && controller.getAButton()) {
            // Hold A to request tank movement. The hardware helper applies the approved limits.
            double left = -controller.getLeftY();
            double right = -controller.getRightY();
            hardware.driveTank(left, right);
        } else {
            hardware.stopTank();
        }
    }

    @Override
    public void disabledInit() {
        hardware.stopTank();
    }

    @Override
    public void autonomousInit() {
        hardware.stopTank();
    }

    @Override
    public void testInit() {
        hardware.stopTank();
    }
}
