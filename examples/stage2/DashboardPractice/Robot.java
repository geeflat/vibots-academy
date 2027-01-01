package frc.robot;

import edu.wpi.first.networktables.BooleanPublisher;
import edu.wpi.first.networktables.DoublePublisher;
import edu.wpi.first.networktables.NetworkTableInstance;
import edu.wpi.first.wpilibj.TimedRobot;
import edu.wpi.first.wpilibj.XboxController;

/** Read-only dashboard practice. No motor commands. */
public class Robot extends TimedRobot {
    private static final int CONTROLLER_PORT = 0; // Verify USB slot with mentor.
    private final XboxController controller = new XboxController(CONTROLLER_PORT);
    private final BooleanPublisher connectedPub = NetworkTableInstance.getDefault()
        .getTable("Training").getBooleanTopic("ControllerConnected").publish();
    private final BooleanPublisher aHeld = NetworkTableInstance.getDefault()
        .getTable("Training").getBooleanTopic("AHeld").publish();
    private final DoublePublisher requestedOutput = NetworkTableInstance.getDefault()
        .getTable("Training").getDoubleTopic("RequestedOutput").publish();

    @Override
    public void robotPeriodic() {
        boolean connected = controller.isConnected();
        connectedPub.set(connected);
        aHeld.set(connected && controller.getAButton());
        // This is a joystick request, not measured motor velocity or an actuator command.
        double request = 0.0;
        if (connected) {
            request = -controller.getLeftY();
        }
        requestedOutput.set(request);
    }
}
