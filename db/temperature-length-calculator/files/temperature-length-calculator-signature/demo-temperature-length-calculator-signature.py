"""Demo program for the Temperature Converter + Length Converter Mix Database (temperature-length-calculator-signature).
Run: python3 demo-temperature-length-calculator-signature.py
The calculator computes from the numbers given.
"""
# temperature-length-calculator-signature record 1: What A Temperature Converter + Length Converter Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
temp_c = 20
length_m = 2
fahrenheit = temp_c * 9 / 5 + 32
length_cm = length_m * 100
length_in = length_m * 39.3701
print(f"Worked example: temperature {temp_c} degrees Celsius and length {length_m} metres — temperature {fmt(fahrenheit)} degrees Fahrenheit, length {fmt(length_cm)} centimetres, length {fmt(length_in)} inches.")
print(f"Equation: fahrenheit = {temp_c} x 9 / 5 + 32 = {fmt(fahrenheit)}.")
