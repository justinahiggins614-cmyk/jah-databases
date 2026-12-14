"""Demo program for the Coffee Ratio Calculator Database (coffee-ratio-calculator).
Run: python3 demo-coffee-ratio-calculator.py
The calculator computes from the numbers given.
"""
# coffee-ratio-calculator record 1: What A Coffee Ratio Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
coffee = 15
water = 250
ratio = water / coffee if coffee > 0 else 0
total = coffee + water
strength = coffee / total * 100 if total > 0 else 0
print(f"Worked example: coffee {coffee} grams and water {water} grams — brew ratio {fmt(ratio)}, total brew weight {fmt(total)} grams, coffee strength {fmt(strength)} percent.")
print(f"Equation: brew ratio = {water} / {coffee} = {fmt(ratio)}.")
