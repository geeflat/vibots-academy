package frc.robot;

import com.revrobotics.Rev2mDistanceSensor;
import com.revrobotics.Rev2mDistanceSensor.Port;
import com.revrobotics.Rev2mDistanceSensor.Unit;
import edu.wpi.first.networktables.BooleanPublisher;
import edu.wpi.first.networktables.DoublePublisher;
import edu.wpi.first.networktables.NetworkTableInstance;
import edu.wpi.first.wpilibj.TimedRobot;
import edu.wpi.first.wpilibj.Timer;

/** REV 2m sensor diagnostic example for the 2026 legacy roboRIO. No motor commands. */
public class Robot extends TimedRobot {
    private final Rev2mDistanceSensor distanceSensor = new Rev2mDistanceSensor(Port.kOnboard);
    private double distanceM = 0.0;
    private boolean distanceValid = false;

    // Illustrative values: mentor verifies port, usable range and age on the real sensor.
    private static final double MAX_AGE_S = 0.15;
    private static final double MIN_RANGE_M = 0.05;
    private static final double MAX_RANGE_M = 1.0;
    private static final double NEAR_DISTANCE_M = 0.30; // Display threshold only.

    private final DoublePublisher distancePub = NetworkTableInstance.getDefault()
        .getTable("Training").getDoubleTopic("Distance_m").publish();
    private final BooleanPublisher validPub = NetworkTableInstance.getDefault()
        .getTable("Training").getBooleanTopic("DistanceValid").publish();
    private final BooleanPublisher nearPub = NetworkTableInstance.getDefault()
        .getTable("Training").getBooleanTopic("ObjectNear").publish();

    @Override
    public void robotInit() {
        distanceSensor.setAutomaticMode(true);
    }

    private void updateDistance() {
        double measuredAt = distanceSensor.getTimestamp();
        distanceM = distanceSensor.getRange(Unit.kMillimeters) / 1000.0;
        double age = Timer.getFPGATimestamp() - measuredAt;
        // Preserve the full diagnostic guard; it is not a safety-rated sensor check.
        distanceValid = distanceSensor.isEnabled()
            && distanceSensor.isRangeValid()
            && measuredAt >= 0.0
            && measuredAt == distanceSensor.getTimestamp()
            && age >= 0.0 && age <= MAX_AGE_S
            && Double.isFinite(distanceM)
            && distanceM >= MIN_RANGE_M
            && distanceM <= MAX_RANGE_M;
    }

    @Override
    public void robotPeriodic() {
        updateDistance();
        distancePub.set(distanceM);
        validPub.set(distanceValid);
        boolean objectNear = distanceValid && distanceM <= NEAR_DISTANCE_M;
        nearPub.set(objectNear);
    }
}
