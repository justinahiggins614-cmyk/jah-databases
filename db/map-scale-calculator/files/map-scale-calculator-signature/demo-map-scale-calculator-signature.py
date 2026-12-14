"""Demo program for the Map Scale Calculator Database (map-scale-calculator-signature).
Run: python3 demo-map-scale-calculator-signature.py
The calculator computes from the numbers given.
"""
# map-scale-calculator-signature record 1: What A Map Scale Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
map_cm = 2
scale = 50000
real_cm = map_cm * scale
real_m = real_cm / 100
real_km = real_cm / 100000
print(f"Worked example: map distance {map_cm} centimetres at a scale of 1 to {scale} — real distance {fmt(real_cm)} centimetres, real distance {fmt(real_m)} metres, real distance {fmt(real_km)} kilometres.")
print(f"Equation: real distance = {map_cm} x {scale} = {fmt(real_cm)}.")
