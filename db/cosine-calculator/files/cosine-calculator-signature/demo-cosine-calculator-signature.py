"""Demo program for the Cosine Calculator Database (cosine-calculator-signature).
Run: python3 demo-cosine-calculator-signature.py
The calculator computes from the numbers given.
"""
# cosine-calculator-signature record 1: What A Cosine Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
angle = 60
cosine = math.cos(math.radians(angle))
print(f"Worked example: angle {angle} degrees — cosine {fmt(cosine)}.")
print(f"Equation: cosine = cos({angle} degrees) = {fmt(cosine)}.")
