package frc.robot;

import com.ctre.phoenix6.StatusSignal;
import com.ctre.phoenix6.hardware.TalonFX;
import com.revrobotics.Rev2mDistanceSensor;
import com.revrobotics.Rev2mDistanceSensor.Port;
import com.revrobotics.Rev2mDistanceSensor.Unit;
import edu.wpi.first.networktables.BooleanPublisher;
import edu.wpi.first.networktables.DoublePublisher;
import edu.wpi.first.networktables.NetworkTable;
import edu.wpi.first.networktables.NetworkTableInstance;
import edu.wpi.first.units.measure.Angle;
import edu.wpi.first.units.measure.AngularVelocity;
import edu.wpi.first.wpilibj.TimedRobot;
import edu.wpi.first.wpilibj.Timer;
import edu.wpi.first.wpilibj.XboxController;

/** Draft practice project source. Build and validate on the actual 2026 rigs before release. */
public class Robot extends TimedRobot {
    // Mentor-only configuration. All hardware and movement are off in the draft.
    private static final boolean USE_TANK = false;
    private static final boolean USE_POINTER = false;
    private static final boolean USE_DISTANCE = false;
    private static final boolean ALLOW_TANK_MOVEMENT = false;
    private static final int LEFT_ID = 1;
    private static final int RIGHT_ID = 2;
    private static final int POINTER_ID = 3;
    private static final int CONTROLLER_PORT = 0;
    private static final double MAX_OUTPUT = 0.0; // Mentor sets verified ceiling.
    private static final double DEADBAND = 0.08;
    private static final double MAX_AGE_S = 0.15;
    private static final double MIN_RANGE_M = 0.05;
    private static final double MAX_RANGE_M = 1.0;
    private static final double NEAR_DISTANCE_M = 0.30; // Display only.

    private final XboxController controller = new XboxController(CONTROLLER_PORT);
    private TalonFX leftMotor;
    private TalonFX rightMotor;
    private TalonFX motor;
    private Rev2mDistanceSensor distanceSensor;
    private double distanceM;
    private boolean distanceValid;

    private final NetworkTable training = NetworkTableInstance.getDefault().getTable("Training");
    private final BooleanPublisher connectedPub = training.getBooleanTopic("ControllerConnected").publish();
    private final BooleanPublisher aHeld = training.getBooleanTopic("AHeld").publish();
    private final DoublePublisher requestedOutput = training.getDoubleTopic("RequestedOutput").publish();
    private final DoublePublisher distancePub = training.getDoubleTopic("Distance_m").publish();
    private final BooleanPublisher validPub = training.getBooleanTopic("DistanceValid").publish();
    private final BooleanPublisher nearPub = training.getBooleanTopic("ObjectNear").publish();
    private final DoublePublisher positionPub = training.getDoubleTopic("Position_rot").publish();
    private final DoublePublisher velocityPub = training.getDoubleTopic("Velocity_rps").publish();
    private final BooleanPublisher feedbackPub = training.getBooleanTopic("EncoderValid").publish();

    @Override
    public void robotInit() {
        // Mentor verifies IDs, bus, inversion, current limits, feedback and physical clearance.
        // Values below assume the legacy roboRIO CAN bus; adapt to actual hardware before release.
        if (USE_TANK) {
            leftMotor = new TalonFX(LEFT_ID);
            rightMotor = new TalonFX(RIGHT_ID);
        }
        if (USE_POINTER) {
            motor = new TalonFX(POINTER_ID);
        } else if (USE_TANK) {
            motor = leftMotor; // Observe the left encoder on the tank profile.
        }
        if (USE_DISTANCE) {
            distanceSensor = new Rev2mDistanceSensor(Port.kOnboard);
            distanceSensor.setAutomaticMode(true);
        }
    }

    @Override
    public void robotPeriodic() {
        boolean connected = controller.isConnected();
        connectedPub.set(connected);
        aHeld.set(connected && controller.getAButton());
        double request = 0.0;
        if (connected) {
            request = -controller.getLeftY();
        }
        requestedOutput.set(request);

        if (distanceSensor != null) {
            updateDistance();
        } else {
            distanceM = 0.0;
            distanceValid = false;
        }
        distancePub.set(distanceM);
        validPub.set(distanceValid);
        boolean objectNear = distanceValid && distanceM <= NEAR_DISTANCE_M;
        nearPub.set(objectNear);

        if (motor != null) {
            StatusSignal<Angle> positionSignal = motor.getPosition();
            double positionRot = positionSignal.getValueAsDouble();
            StatusSignal<AngularVelocity> velocitySignal = motor.getVelocity();
            double velocityRps = velocitySignal.getValueAsDouble();
            boolean feedbackValid = positionSignal.getStatus().isOK()
                && velocitySignal.getStatus().isOK()
                && Double.isFinite(positionRot) && Double.isFinite(velocityRps);
            positionPub.set(positionRot);
            velocityPub.set(velocityRps);
            feedbackPub.set(feedbackValid);
        } else {
            positionPub.set(0.0);
            velocityPub.set(0.0);
            feedbackPub.set(false);
        }
    }

    private void updateDistance() {
        double measuredAt = distanceSensor.getTimestamp();
        distanceM = distanceSensor.getRange(Unit.kMillimeters) / 1000.0;
        double age = Timer.getFPGATimestamp() - measuredAt;
        // Diagnostic only; never use this flag alone as permission to move.
        distanceValid = distanceSensor.isEnabled()
            && distanceSensor.isRangeValid()
            && measuredAt >= 0.0
            && measuredAt == distanceSensor.getTimestamp()
            && age >= 0.0 && age <= MAX_AGE_S
            && Double.isFinite(distanceM)
            && distanceM >= MIN_RANGE_M && distanceM <= MAX_RANGE_M;
    }

    @Override
    public void teleopPeriodic() {
        if (USE_TANK && ALLOW_TANK_MOVEMENT && !USE_POINTER
                && controller.isConnected() && controller.getAButton()
                && MAX_OUTPUT > 0.0 && MAX_OUTPUT <= 1.0) {
            double left = centered(-controller.getLeftY()) * MAX_OUTPUT;
            double right = centered(-controller.getRightY()) * MAX_OUTPUT;
            leftMotor.set(left);
            rightMotor.set(right);
        } else {
            stopTank();
        }
    }

    private double centered(double value) {
        if (Math.abs(value) < DEADBAND) {
            return 0.0;
        }
        return value;
    }

    private void stopTank() {
        if (leftMotor != null && rightMotor != null) {
            leftMotor.stopMotor();
            rightMotor.stopMotor();
        }
    }

    @Override
    public void disabledInit() {
        stopTank();
    }

    @Override
    public void autonomousInit() {
        stopTank();
    }
}
