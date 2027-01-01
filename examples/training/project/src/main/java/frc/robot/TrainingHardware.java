package frc.robot;

import com.ctre.phoenix6.CANBus;
import com.ctre.phoenix6.StatusSignal;
import com.ctre.phoenix6.hardware.TalonFX;
import com.revrobotics.Rev2mDistanceSensor;
import com.revrobotics.Rev2mDistanceSensor.Port;
import com.revrobotics.Rev2mDistanceSensor.Unit;
import edu.wpi.first.units.measure.Angle;
import edu.wpi.first.units.measure.AngularVelocity;
import edu.wpi.first.wpilibj.DriverStation;
import edu.wpi.first.wpilibj.RobotBase;
import edu.wpi.first.wpilibj.Timer;

/**
 * Mentor support code. Handles real/simulated hardware, diagnostic checks and bounded outputs.
 * Read this when tracing a physical device to its software object; no need to rewrite it.
 */
public final class TrainingHardware {
    private TalonFX leftMotor;
    private TalonFX rightMotor;
    private TalonFX feedbackMotor;
    private Rev2mDistanceSensor distanceSensor;
    private boolean tankConfigured;

    private double distanceM;
    private boolean distanceValid;
    private double positionRot;
    private double velocityRps;
    private boolean encoderValid;
    private double simulatedLeftOutput;

    private static final double MAX_SENSOR_AGE_S = 0.15;
    private static final double MIN_RANGE_M = 0.05;
    private static final double MAX_RANGE_M = 1.0;
    private static final double SIM_MAX_OUTPUT = 0.25;

    public void initialize() {
        // No vendor devices or native REV sensor code are initialized on a desktop.
        if (isSimulation() || Constants.RIG == Constants.Rig.UNCONFIGURED) {
            return;
        }
        CANBus bus = new CANBus(Constants.CAN_BUS);
        if (Constants.RIG == Constants.Rig.TANK) {
            if (validId(Constants.LEFT_MOTOR_ID) && validId(Constants.RIGHT_MOTOR_ID)
                    && Constants.LEFT_MOTOR_ID != Constants.RIGHT_MOTOR_ID) {
                leftMotor = new TalonFX(Constants.LEFT_MOTOR_ID, bus);
                rightMotor = new TalonFX(Constants.RIGHT_MOTOR_ID, bus);
                feedbackMotor = leftMotor;
                tankConfigured = true;
            }
        } else if (validId(Constants.BENCH_MOTOR_ID)) {
            feedbackMotor = new TalonFX(Constants.BENCH_MOTOR_ID, bus);
        }
        if (Constants.HAS_DISTANCE_SENSOR) {
            distanceSensor = new Rev2mDistanceSensor(Constants.DISTANCE_ON_MXP ? Port.kMXP : Port.kOnboard);
            distanceSensor.setAutomaticMode(true);
        }
    }

    private boolean validId(int id) {
        return id >= 0 && id <= 62;
    }

    public boolean isSimulation() {
        return RobotBase.isSimulation();
    }

    public boolean driveReady() {
        if (isSimulation()) {
            return true;
        }
        return tankConfigured && Constants.ALLOW_TANK_MOVEMENT
                && Double.isFinite(Constants.MAX_TANK_OUTPUT)
                && Constants.MAX_TANK_OUTPUT > 0.0 && Constants.MAX_TANK_OUTPUT <= 1.0;
    }

    public void driveTank(double left, double right) {
        // Independently reject commands outside enabled teleop or with invalid inputs.
        if (!DriverStation.isTeleopEnabled() || !driveReady()
                || !Double.isFinite(left) || !Double.isFinite(right)) {
            stopTank();
            return;
        }
        double maximum = isSimulation() ? SIM_MAX_OUTPUT : Constants.MAX_TANK_OUTPUT;
        double leftOutput = TrainingMath.limitedOutput(left, Constants.DEADBAND, maximum);
        double rightOutput = TrainingMath.limitedOutput(right, Constants.DEADBAND, maximum);
        if (isSimulation()) {
            simulatedLeftOutput = leftOutput;
        } else {
            // Mentor verifies motor-controller inversion and current limits before release.
            leftMotor.set(leftOutput);
            rightMotor.set(rightOutput);
        }
    }

    public void stopTank() {
        simulatedLeftOutput = 0.0;
        if (leftMotor != null && rightMotor != null) {
            leftMotor.stopMotor();
            rightMotor.stopMotor();
        }
    }

    public void updateFeedback(boolean controllerConnected, double simulationTrigger) {
        if (isSimulation()) {
            // Deliberately simple practice values, NOT a physical drivetrain or sensor model.
            if (!DriverStation.isTeleopEnabled() || !controllerConnected) {
                simulatedLeftOutput = 0.0;
            }
            velocityRps = simulatedLeftOutput * 10.0;
            positionRot += velocityRps * 0.020;
            encoderValid = true;
            distanceValid = controllerConnected && Double.isFinite(simulationTrigger);
            distanceM = distanceValid
                    ? 0.20 + 0.80 * Math.max(0.0, Math.min(1.0, simulationTrigger)) : 0.0;
            return;
        }

        distanceM = 0.0;
        distanceValid = false;
        if (distanceSensor != null) {
            double measuredAt = distanceSensor.getTimestamp();
            double reading = distanceSensor.getRange(Unit.kMillimeters) / 1000.0;
            double age = Timer.getFPGATimestamp() - measuredAt;
            distanceValid = distanceSensor.isEnabled() && distanceSensor.isRangeValid()
                    && measuredAt >= 0.0 && measuredAt == distanceSensor.getTimestamp()
                    && age >= 0.0 && age <= MAX_SENSOR_AGE_S
                    && Double.isFinite(reading) && reading >= MIN_RANGE_M && reading <= MAX_RANGE_M;
            distanceM = distanceValid ? reading : 0.0;
        }

        positionRot = 0.0;
        velocityRps = 0.0;
        encoderValid = false;
        if (feedbackMotor != null) {
            StatusSignal<Angle> positionSignal = feedbackMotor.getPosition();
            StatusSignal<AngularVelocity> velocitySignal = feedbackMotor.getVelocity();
            double position = positionSignal.getValueAsDouble();
            double velocity = velocitySignal.getValueAsDouble();
            encoderValid = positionSignal.getStatus().isOK() && velocitySignal.getStatus().isOK()
                    && Double.isFinite(position) && Double.isFinite(velocity);
            if (encoderValid) {
                positionRot = position;
                velocityRps = velocity;
            }
        }
    }

    public double distanceMeters() { return distanceM; }
    public boolean distanceValid() { return distanceValid; }
    public double positionRotations() { return positionRot; }
    public double velocityRotationsPerSecond() { return velocityRps; }
    public boolean encoderValid() { return encoderValid; }
}
