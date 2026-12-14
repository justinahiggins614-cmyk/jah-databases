"""Demo program for the Driving Time Calculator Database (driving-time-calculator-signature).
Run: python3 demo-driving-time-calculator-signature.py
The calculator computes from the numbers given.
"""
# driving-time-calculator-signature record 1: What A Driving Time Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _dtdv(i):
    distance, speed = i["distance"], i["speed"]
    if speed == 0:
        return None, "Speed must be greater than zero."
    hours = distance / speed
    return {"hours": hours, "minutes": hours * 60, "seconds": hours * 3600}, None
distance = 120
speed = 60
res, err = _dtdv({'distance': distance, 'speed': speed})
hours = res['hours']
minutes = res['minutes']
seconds = res['seconds']
print(f"Worked example: distance {distance} miles at {speed} miles an hour — hours {fmt(hours)}, minutes {fmt(minutes)}, seconds {fmt(seconds)}.")
print(f"Equation: hours = {distance} miles over {speed} miles an hour = {fmt(hours)}.")
