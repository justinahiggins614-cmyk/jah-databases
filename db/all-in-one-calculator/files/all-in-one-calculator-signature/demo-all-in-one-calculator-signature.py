"""Demo program for the All-in-One Calculator Database (all-in-one-calculator-signature).
Run: python3 demo-all-in-one-calculator-signature.py
The calculator computes from the numbers given.
"""
# all-in-one-calculator-signature record 1: What An All-in-One Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
family = 2
x = 20
y = 200
z = 0
primary = (x + y) if family == 0 else (x / y) if family == 1 else (x * y / 100) if family == 2 else ((x * (y / 12) / (1 - (1 + y / 12) ** -z)) if y != 0 else (x / z)) if family == 3 else (x / y ** 2) if family == 4 else (x * 9 / 5 + 32) if family == 5 else (x * 100) if family == 6 else (x * (1 + y) ** z) if family == 7 else (x / 16) if family == 8 else (x * y) if family == 9 else (x / y) if family == 10 else (x * y)
secondary = (x - y) if family == 0 else (primary * 100) if family == 1 else (y - primary) if family == 2 else (primary * z) if family == 3 else (18.5 * y ** 2) if family == 4 else (x + 273.15) if family == 5 else (x * 39.3701) if family == 6 else (primary - x) if family == 7 else (y / z * 4) if family == 8 else (x * y * z) if family == 9 else ((x / y) * z) if family == 10 else (2 * (x + y))
tertiary = (x * y) if family == 0 else (1 - primary) if family == 1 else (x / 100) if family == 2 else ((primary * z) - x) if family == 3 else (24.9 * y ** 2) if family == 4 else (100 - x) if family == 5 else (x * 3.28084) if family == 6 else ((1 + y) ** z) if family == 7 else (y / z * 100) if family == 8 else ((x * y * z) / 12) if family == 9 else (z / y) if family == 10 else ((x ** 2 + y ** 2) ** 0.5)
print(f"Worked example: family {family}, first value {x}, second value {y} and third value {z} — primary result {fmt(primary)}, secondary result {fmt(secondary)}, tertiary result {fmt(tertiary)}.")
print(f"Equation: primary result = family {family} from {x}, {y} and {z} = {fmt(primary)}.")
