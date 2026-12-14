"""Demo program for the Swimming Pace Calculator Database (swimming-pace-calculator-signature).
Run: python3 demo-swimming-pace-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# swimming-pace-calculator-signature record 1: What A Swimming Pace Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
distance_m = 1500
time_min = 30
pace_100m = time_min / (distance_m / 100)
pace_100yd = time_min / (distance_m / 91.44)
speed_kmh = (distance_m / 1000) / (time_min / 60)
print(f"Worked example: distance {distance_m} m and time {time_min} minutes — pace {fmt(pace_100m)} minutes per 100 metres, pace {fmt(pace_100yd)} minutes per 100 yards, speed {fmt(speed_kmh)} kilometres per hour.")
print('Equation: Pace per hundred metres = 30 / (1500 / 100) = 2.00000.')
