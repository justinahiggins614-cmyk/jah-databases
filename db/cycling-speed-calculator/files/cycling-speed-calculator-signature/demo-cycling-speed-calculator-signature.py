"""Demo program for the Cycling Speed Calculator Database (cycling-speed-calculator-signature).
Run: python3 demo-cycling-speed-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# cycling-speed-calculator-signature record 1: What A Cycling Speed Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
distance_km = 40
time_min = 60
speed_kmh = 60 * distance_km / time_min
speed_mph = speed_kmh * 0.621371
pace = time_min / distance_km
print(f"Worked example: distance {distance_km} km and time {time_min} minutes — speed {fmt(speed_kmh)} kilometres per hour, speed {fmt(speed_mph)} miles per hour, pace {fmt(pace)} minutes per kilometre.")
print('Equation: Speed = 60 x 40 / 60 = 40.00000 kilometres per hour.')
