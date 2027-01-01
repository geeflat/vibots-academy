package frc.robot;

/** Settings, not robot behavior. Real hardware values are set by a mentor. */
public final class Constants {
    private Constants() {}

    public static final int CONTROLLER_PORT = 0;
    public static final double NEAR_DISTANCE_M = 0.30; // Display only; student exercise.
    public static final double DEADBAND = 0.08;

    // MENTOR CONFIGURATION — do not change in student exercises.
    public enum Rig { UNCONFIGURED, MOTOR_BOARD, POINTER_BOARD, TANK }

    public static final Rig RIG = Rig.UNCONFIGURED;
    public static final String CAN_BUS = "rio";
    public static final int LEFT_MOTOR_ID = -1;
    public static final int RIGHT_MOTOR_ID = -1;
    public static final int BENCH_MOTOR_ID = -1;
    public static final boolean HAS_DISTANCE_SENSOR = false;
    public static final boolean DISTANCE_ON_MXP = false;

    // Zero/false until the mentor confirms the correct secured chassis, direction,
    // controller configuration, current limits, stop behavior and safe output.
    public static final boolean ALLOW_TANK_MOVEMENT = false;
    public static final double MAX_TANK_OUTPUT = 0.0;
}
