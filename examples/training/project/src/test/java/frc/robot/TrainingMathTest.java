package frc.robot;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.Test;

class TrainingMathTest {
    @Test
    void deadbandAndSignedScaling() {
        assertEquals(0.0, TrainingMath.limitedOutput(0.03, 0.08, 0.25));
        assertEquals(0.125, TrainingMath.limitedOutput(0.5, 0.08, 0.25));
        assertEquals(-0.125, TrainingMath.limitedOutput(-0.5, 0.08, 0.25));
    }

    @Test
    void boundsAndInvalidValues() {
        assertEquals(0.25, TrainingMath.limitedOutput(2.0, 0.08, 0.25));
        assertEquals(-0.25, TrainingMath.limitedOutput(-2.0, 0.08, 0.25));
        assertEquals(0.0, TrainingMath.limitedOutput(Double.NaN, 0.08, 0.25));
        assertEquals(0.0, TrainingMath.limitedOutput(1.0, 0.08, 0.0));
        assertEquals(0.0, TrainingMath.limitedOutput(1.0, 0.08, 1.5));
    }
}
