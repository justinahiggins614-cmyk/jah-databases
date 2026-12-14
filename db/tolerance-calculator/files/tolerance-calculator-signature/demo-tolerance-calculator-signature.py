"""Demo program for the Tolerance Calculator Database (tolerance-calculator-signature).
Run: python3 demo-tolerance-calculator-signature.py
The calculator computes from the numbers given.
"""
# tolerance-calculator-signature record 1: What A Tolerance Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: upper limit = nominal size + tolerance; lower limit = nominal size - tolerance; tolerance width = 2 x tolerance.")
nominal = 50
tolerance = 0.1
upper_limit = nominal + tolerance
lower_limit = nominal - tolerance
tolerance_width = 2 * tolerance
print(f"Worked example: nominal size {nominal} and tolerance {tolerance} — upper limit {fmt(upper_limit)}, lower limit {fmt(lower_limit)}, tolerance width {fmt(tolerance_width)}.")
print(f"Equation: upper limit = {nominal} + {tolerance} = {fmt(upper_limit)}.")
