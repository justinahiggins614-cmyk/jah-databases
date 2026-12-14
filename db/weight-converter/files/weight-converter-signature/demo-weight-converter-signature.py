"""Demo program for the Weight Converter Database (weight-converter-signature).
Run: python3 demo-weight-converter-signature.py
The calculator computes from the numbers given.
"""
# weight-converter-signature record 1: What A Weight Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
kg = 70
pounds = kg / 0.45359237
ounces = kg * 16 / 0.45359237
stone = kg / 6.35029318
print(f"Worked example: weight {kg} kilograms — pounds {fmt(pounds)}, ounces {fmt(ounces)}, stone {fmt(stone)}.")
print(f"Equation: pounds = {kg} / 0.45359237 = {fmt(pounds)}.")
