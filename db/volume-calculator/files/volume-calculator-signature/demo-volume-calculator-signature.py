"""Demo program for the Volume Calculator Database (volume-calculator-signature).
Run: python3 demo-volume-calculator-signature.py
The calculator computes from the numbers given.
"""
# volume-calculator-signature record 1: What A Volume Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
liters = 1
milliliters = liters * 1000
gallons = liters / 3.78541
quarts = liters / 0.946353
print(f"Worked example: volume {liters} liters — millilitres {fmt(milliliters)}, gallons {fmt(gallons)}, quarts {fmt(quarts)}.")
print(f"Equation: gallons = {liters} / 3.78541 = {fmt(gallons)}.")
