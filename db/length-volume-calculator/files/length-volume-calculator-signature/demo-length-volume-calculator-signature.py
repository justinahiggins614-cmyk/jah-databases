"""Demo program for the Length Converter + Volume Converter Mix Database (length-volume-calculator-signature).
Run: python3 demo-length-volume-calculator-signature.py
The calculator computes from the numbers given.
"""
# length-volume-calculator-signature record 1: What A Length Converter + Volume Converter Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length_m = 2
volume_l = 3
length_cm = length_m * 100
length_in = length_m * 39.3701
volume_ml = volume_l * 1000
volume_gal = volume_l * 0.264172
print(f"Worked example: length {length_m} metres and volume {volume_l} litres — length {fmt(length_cm)} centimetres, length {fmt(length_in)} inches, volume {fmt(volume_ml)} millilitres, volume {fmt(volume_gal)} gallons.")
print(f"Equation: length in centimetres = {length_m} x 100 = {fmt(length_cm)}.")
