"""Demo program for the Shipping Dimensional Weight Calculator Database (shipping-dimensional-weight-calculator-signature).
Run: python3 demo-shipping-dimensional-weight-calculator-signature.py
The calculator computes from the numbers given.
"""
# shipping-dimensional-weight-calculator-signature record 1: What A Shipping Dimensional Weight Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
l = 12
w = 12
h = 12
volume = l * w * h
dim_weight = l * w * h / 139
print(f"Worked example: length {l} inches, width {w} inches and height {h} inches — volume {fmt(volume)} cubic inches, dimensional weight {fmt(dim_weight)} pounds.")
print(f"Equation: dimensional weight = {l} x {w} x {h} / 139 = {fmt(dim_weight)}.")
