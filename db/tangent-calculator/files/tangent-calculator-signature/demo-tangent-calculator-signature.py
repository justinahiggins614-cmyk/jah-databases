"""Demo program for the Tangent Calculator Database (tangent-calculator-signature).
Run: python3 demo-tangent-calculator-signature.py
The calculator computes from the numbers given.
"""
# tangent-calculator-signature record 1: What A Tangent Calculator Is
import math
import statistics
def fmt(v):
    if isinstance(v, list):
        return ", ".join(fmt(x) for x in v)
    return f"{v:.5f}" if isinstance(v, float) else str(v)
angle = 30
tangent = math.tan(math.radians(angle))
print(f"Worked example: angle {angle} degrees — tangent {fmt(tangent)}.")
print(f"Equation: tangent = tan({angle} degrees) = {fmt(tangent)}.")
