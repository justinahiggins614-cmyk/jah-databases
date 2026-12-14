"""Demo program for the Running Pace Calculator + Calorie Calculator Mix Database (running-pace-calorie-calculator-signature).
Run: python3 demo-running-pace-calorie-calculator-signature.py
The calculator computes from the numbers given.
"""
# running-pace-calorie-calculator-signature record 1: What A Running Pace Calculator + Calorie Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
distance_km = 10
time_min = 50
weight_kg = 70
pace_min_km = time_min / distance_km if distance_km else 0
speed_kmh = 60 * distance_km / time_min if time_min else 0
calories = weight_kg * distance_km
pace_min_mile = pace_min_km * 1.60934
print(f"Worked example: distance {distance_km} kilometres, time {time_min} minutes and weight {weight_kg} kilograms — pace {fmt(pace_min_km)} minutes per kilometre, speed {fmt(speed_kmh)} kilometres per hour, calories {fmt(calories)}, pace {fmt(pace_min_mile)} minutes per mile.")
print(f"Equation: calories = {weight_kg} x {distance_km} = {fmt(calories)}.")
