"""Demo program for the Temperature Converter Database (temperature-converter-signature).
Run: python3 demo-temperature-converter-signature.py
The calculator computes from the numbers given.
"""
# temperature-converter-signature record 1: What A Temperature Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
c = 100
fahrenheit = c * 9 / 5 + 32
kelvin = c + 273.15
print(f"Worked example: temperature {c} degrees Celsius — Fahrenheit {fmt(fahrenheit)}, kelvin {fmt(kelvin)}.")
print(f"Equation: Fahrenheit = ({c} x 9 / 5) + 32 = {fmt(fahrenheit)}.")
