package frc.robot;

/** Small pure helper; can be tested without connecting to hardware. */
final class TrainingMath {
    private TrainingMath() {}

    static double limitedOutput(double request, double deadband, double maxOutput) {
        if (!Double.isFinite(request) || !Double.isFinite(deadband)
                || !Double.isFinite(maxOutput) || deadband < 0.0 || deadband >= 1.0
                || maxOutput <= 0.0 || maxOutput > 1.0) {
            return 0.0;
        }
        if (Math.abs(request) < deadband) {
            return 0.0;
        }
        return Math.max(-1.0, Math.min(1.0, request)) * maxOutput;
    }
}
