"""Demo program for the Force Converter Database (force-converter-signature).
Run: python3 demo-force-converter-signature.py
The calculator computes from the numbers given.
"""
# force-converter-signature record 1: What A Force Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
newtons = 9.80665
lbf = newtons / 4.4482216152605
kgf = newtons / 9.80665
dynes = newtons * 100000
print(f"Worked example: force {newtons} newtons — pound-force {fmt(lbf)}, kilogram-force {fmt(kgf)}, dynes {fmt(dynes)}.")
print(f"Equation: pound-force = {newtons} / 4.4482216152605 = {fmt(lbf)}.")
