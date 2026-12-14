"""Demo program for the Lighting Calculator Database (lighting-calculator-signature).
Run: python3 demo-lighting-calculator-signature.py
The calculator computes from the numbers given.
"""
# lighting-calculator-signature record 1: What A Lighting Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: illuminance in lux = lumens / area in square metres; illuminance in footcandles = lux / 10.764.")
lumens = 1000
area_m2 = 10
lux = lumens / area_m2
footcandles = lux / 10.764
print(f"Worked example: light output {lumens} and area {area_m2} — illuminance {fmt(lux)} lux, illuminance {fmt(footcandles)} footcandles.")
print(f"Equation: illuminance = {lumens} / {area_m2} = {fmt(lux)}.")
