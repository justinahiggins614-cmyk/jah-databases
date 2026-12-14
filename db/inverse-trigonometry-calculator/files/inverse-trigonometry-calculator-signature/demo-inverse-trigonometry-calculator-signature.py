"""Demo program for the Inverse Trigonometry Calculator Database (inverse-trigonometry-calculator-signature).
Run: python3 demo-inverse-trigonometry-calculator-signature.py
The calculator computes from the numbers given.
"""
# inverse-trigonometry-calculator-signature record 1: What An Inverse Trigonometry Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
x = 0.5
arcsin = math.degrees(math.asin(x))
arccos = math.degrees(math.acos(x))
arctan = math.degrees(math.atan(x))
print(f"Worked example: value {x} — arcsine {fmt(arcsin)} degrees, arccosine {fmt(arccos)} degrees, arctangent {fmt(arctan)} degrees.")
print(f"Equation: arcsine = arcsin({x}) = {fmt(arcsin)} degrees.")
