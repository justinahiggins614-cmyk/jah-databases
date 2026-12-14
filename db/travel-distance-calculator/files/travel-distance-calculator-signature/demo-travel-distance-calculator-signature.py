"""Demo program for the Travel Distance Calculator Database (travel-distance-calculator-signature).
Run: python3 demo-travel-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# travel-distance-calculator-signature record 1: What A Travel Distance Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _tdtr(i):
    speed, time_hours = i["speed"], i["time_hours"]
    distance = speed * time_hours
    return {"distance": distance, "distance_km": distance * 1.60934,
            "minutes": time_hours * 60}, None
speed = 60
time_hours = 2.5
res, err = _tdtr({'speed': speed, 'time_hours': time_hours})
distance = res['distance']
distance_km = res['distance_km']
minutes = res['minutes']
print(f"Worked example: speed {speed} miles an hour for {time_hours} hours — distance {fmt(distance)} miles, distance {fmt(distance_km)} kilometres, minutes {fmt(minutes)}.")
print(f"Equation: distance = {speed} miles an hour x {time_hours} hours = {fmt(distance)}.")
