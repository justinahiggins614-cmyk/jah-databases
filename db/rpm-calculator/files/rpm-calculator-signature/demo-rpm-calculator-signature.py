"""Demo program for the RPM Calculator Database (rpm-calculator-signature).
Run: python3 demo-rpm-calculator-signature.py
The calculator computes from the numbers given.
"""
# rpm-calculator-signature record 1: What An RPM Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: revolutions per minute = speed x 60 / (pi x diameter); angular velocity = 2 x speed / diameter; pi is about 3.14159.")
speed_mps = 10
diameter_m = 0.5
rpm = speed_mps * 60 / (math.pi * diameter_m)
angular_velocity = 2 * speed_mps / diameter_m
print(f"Worked example: speed {speed_mps} and diameter {diameter_m} — revolutions {fmt(rpm)} per minute, angular velocity {fmt(angular_velocity)} radians per second.")
print(f"Equation: revolutions per minute = {speed_mps} x 60 / (pi x {diameter_m}) = {fmt(rpm)}.")
