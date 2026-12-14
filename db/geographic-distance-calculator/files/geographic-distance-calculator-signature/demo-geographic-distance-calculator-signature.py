"""Demo program for the Geographic Distance Calculator Database (geographic-distance-calculator-signature).
Run: python3 demo-geographic-distance-calculator-signature.py
The calculator computes from the numbers given.
"""
# geographic-distance-calculator-signature record 1: What A Geographic Distance Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: Earth radius 6371 km; haversine rule; distance in metres = distance in kilometres x 1000.")
lat1 = 0
lon1 = 0
lat2 = 0
lon2 = 1
distance_km = 6371 * 2 * math.asin(math.sqrt(min(1.0, math.sin(math.radians(lat2 - lat1) / 2) ** 2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(math.radians(lon2 - lon1) / 2) ** 2)))
distance_m = distance_km * 1000
print(f"Worked example: latitude 1 {lat1}, longitude 1 {lon1}, latitude 2 {lat2} and longitude 2 {lon2} — distance in kilometres {fmt(distance_km)}, distance in metres {fmt(distance_m)}.")
print(f"Equation: distance = haversine({lat1}, {lon1}, {lat2}, {lon2}) = {fmt(distance_km)}.")
