"""Demo program for the Adaptive Machine Geometry Generator Database (adaptive-machine-geometry-generator-signature).
Run: python3 demo-adaptive-machine-geometry-generator-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
from fractions import Fraction
driver_teeth = 9
driven_teeth = 18
total_teeth = driver_teeth + driven_teeth
gear_ratio = Fraction(driven_teeth, driver_teeth)
driver_turns = 6
driven_turns = Fraction(driver_turns * driver_teeth, driven_teeth)
print("driver teeth:", driver_teeth)
print("driven teeth:", driven_teeth)
print("total teeth:", total_teeth)
print("ratio numerator:", gear_ratio.numerator)
print("ratio denominator:", gear_ratio.denominator)
print("driver turns:", driver_turns)
print("driven turns numerator:", driven_turns.numerator)
print("driven turns denominator:", driven_turns.denominator)
print("driven turns decimal:", _fmt(driver_turns * driver_teeth / driven_teeth))
