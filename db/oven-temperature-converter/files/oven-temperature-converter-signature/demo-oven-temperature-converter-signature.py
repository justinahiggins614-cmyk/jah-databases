"""Demo program for the Oven Temperature Converter Database (oven-temperature-converter-signature).
Run: python3 demo-oven-temperature-converter-signature.py
The calculator computes from the numbers given.
"""
# oven-temperature-converter-signature record 1: What An Oven Temperature Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
f = 350
c = (f - 32) * 5 / 9
k = c + 273.15
print(f"Worked example: Fahrenheit {f} degrees — Celsius {fmt(c)} degrees, Kelvin {fmt(k)} degrees.")
print(f"Equation: Celsius = ({f} - 32) x 5 / 9 = {fmt(c)}.")
