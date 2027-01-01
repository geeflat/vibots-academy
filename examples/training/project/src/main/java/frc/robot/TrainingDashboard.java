package frc.robot;

import edu.wpi.first.networktables.NetworkTable;
import edu.wpi.first.networktables.NetworkTableInstance;

/** Support code: sends named values to the dashboard; never reads control inputs from it. */
public final class TrainingDashboard {
    private final NetworkTable table = NetworkTableInstance.getDefault().getTable("Training");

    public void number(String name, double value) {
        table.getEntry(name).setDouble(value);
    }

    public void flag(String name, boolean value) {
        table.getEntry(name).setBoolean(value);
    }
}
