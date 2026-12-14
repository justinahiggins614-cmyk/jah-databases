"""Demo program for the Self-Calibrating Robotics Architect Database (self-calibrating-robotics-architect-signature).
Run: python3 demo-self-calibrating-robotics-architect-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
from fractions import Fraction
points = 4
base_reading = 5
step = 2
first_reading = base_reading
last_reading = base_reading + (points - 1) * step
points_minus_one = points - 1
divisor = 2
sum_readings = points * base_reading + step * points * (points - 1) // divisor
mean = Fraction(sum_readings, points)
print("points:", points)
print("base reading:", base_reading)
print("step:", step)
print("first reading:", first_reading)
print("last reading:", last_reading)
print("points minus one:", points_minus_one)
print("divisor:", divisor)
print("sum of readings:", sum_readings)
print("mean numerator:", mean.numerator)
print("mean denominator:", mean.denominator)
print("mean decimal:", _fmt(sum_readings / points))
