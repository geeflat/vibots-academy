package frc.robot;

import com.ctre.phoenix6.StatusSignal;
import com.ctre.phoenix6.hardware.TalonFX;
import edu.wpi.first.networktables.BooleanPublisher;
import edu.wpi.first.networktables.DoublePublisher;
import edu.wpi.first.networktables.NetworkTableInstance;
import edu.wpi.first.units.measure.Angle;
import edu.wpi.first.units.measure.AngularVelocity;
import edu.wpi.first.wpilibj.TimedRobot;

/** Read-only Talon FX feedback example for Phoenix 6 26.x. No motor commands. */
public class Robot extends TimedRobot {
    private static final int MOTOR_ID = 1; // Replace with verified device ID before deployment.
    private final TalonFX motor = new TalonFX(MOTOR_ID); // Mentor verifies CAN bus.
    private final DoublePublisher positionPub = NetworkTableInstance.getDefault()
        .getTable("Training").getDoubleTopic("Position_rot").publish();
    private final DoublePublisher velocityPub = NetworkTableInstance.getDefault()
        .getTable("Training").getDoubleTopic("Velocity_rps").publish();
    private final BooleanPublisher feedbackPub = NetworkTableInstance.getDefault()
        .getTable("Training").getBooleanTopic("EncoderValid").publish();

    @Override
    public void robotPeriodic() {
        StatusSignal<Angle> positionSignal = motor.getPosition();
        StatusSignal<AngularVelocity> velocitySignal = motor.getVelocity();
        double positionRot = positionSignal.getValueAsDouble();
        double velocityRps = velocitySignal.getValueAsDouble();
        boolean feedbackValid = positionSignal.getStatus().isOK()
            && velocitySignal.getStatus().isOK()
            && Double.isFinite(positionRot) && Double.isFinite(velocityRps);
        positionPub.set(positionRot);
        velocityPub.set(velocityRps);
        feedbackPub.set(feedbackValid);
    }
}
