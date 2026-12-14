"""Demo program for the Running Pace Calculator Database (running-pace-calculator-signature).
Run: python3 demo-running-pace-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# running-pace-calculator-signature record 25: What A Running Pace Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
distance_km = 10
time_min = 50
pace = time_min / distance_km
pace_mile = pace * 1.60934
speed_kmh = 60 * distance_km / time_min
print(f"Worked example: distance {distance_km} km and time {time_min} minutes — pace {fmt(pace)} minutes per kilometre, pace {fmt(pace_mile)} minutes per mile, speed {fmt(speed_kmh)} kilometres per hour.")
print('Equation: Pace = 50 / 10 = 5.00000 minutes per kilometre.')
