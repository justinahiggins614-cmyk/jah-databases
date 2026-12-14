"""Demo program for the Weight Converter + Volume Converter Mix Database (weight-volume-calculator-signature).
Run: python3 demo-weight-volume-calculator-signature.py
The calculator computes from the numbers given.
"""
# weight-volume-calculator-signature record 1: What A Weight Converter + Volume Converter Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight_kg = 70
volume_l = 3
weight_lb = weight_kg * 2.20462
volume_ml = volume_l * 1000
volume_gal = volume_l * 0.264172
print(f"Worked example: weight {weight_kg} kilograms and volume {volume_l} litres — weight {fmt(weight_lb)} pounds, volume {fmt(volume_ml)} millilitres, volume {fmt(volume_gal)} gallons.")
print(f"Equation: weight in pounds = {weight_kg} x 2.20462 = {fmt(weight_lb)}.")
