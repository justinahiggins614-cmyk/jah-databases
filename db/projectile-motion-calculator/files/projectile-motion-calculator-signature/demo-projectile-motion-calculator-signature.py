"""Demo program for the Projectile Motion Calculator Database (projectile-motion-calculator-signature).
Run: python3 demo-projectile-motion-calculator-signature.py
The calculator computes from the numbers given.
"""
# projectile-motion-calculator-signature record 1: What A Projectile Motion Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
v0 = 20
angle = 45
range = v0 * v0 * math.sin(2 * math.radians(angle)) / 9.80665
max_height = v0 * v0 * math.sin(math.radians(angle)) * math.sin(math.radians(angle)) / (2 * 9.80665)
flight_time = 2 * v0 * math.sin(math.radians(angle)) / 9.80665
print(f"Worked example: launch speed {v0} and launch angle {angle} — range {fmt(range)} metres, maximum height {fmt(max_height)} metres, flight time {fmt(flight_time)} seconds.")
print(f"Equation: range = {v0}^2 x sin(2 x {angle}) / 9.80665 = {fmt(range)}.")
