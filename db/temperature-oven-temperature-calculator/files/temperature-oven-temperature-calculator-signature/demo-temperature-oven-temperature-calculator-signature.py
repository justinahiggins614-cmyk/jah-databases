"""Demo program for the Temperature Converter + Oven Temperature Converter Mix Database (temperature-oven-temperature-calculator-signature).
Run: python3 demo-temperature-oven-temperature-calculator-signature.py
The calculator computes from the numbers given.
"""
# temperature-oven-temperature-calculator-signature record 1: What A Temperature Converter + Oven Temperature Converter Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
temp_c = 20
oven_c = 180
temp_f = temp_c * 9 / 5 + 32
temp_k = temp_c + 273.15
oven_f = oven_c * 9 / 5 + 32
oven_k = oven_c + 273.15
print(f"Worked example: temperature {temp_c} Celsius and oven temperature {oven_c} Celsius — temperature {fmt(temp_f)} Fahrenheit, temperature {fmt(temp_k)} Kelvin, oven temperature {fmt(oven_f)} Fahrenheit, oven temperature {fmt(oven_k)} Kelvin.")
print(f"Equation: Fahrenheit = {temp_c} x 9 / 5 + 32 = {fmt(temp_f)}.")
