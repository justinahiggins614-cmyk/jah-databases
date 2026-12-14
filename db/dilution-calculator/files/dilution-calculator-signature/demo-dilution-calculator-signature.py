"""Demo program for the Dilution Calculator Database (dilution-calculator-signature).
Run: python3 demo-dilution-calculator-signature.py
The calculator computes from the numbers given.
"""
# dilution-calculator-signature record 1: What A Dilution Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: C1 x V1 = C2 x V2; dilution factor = V2 / V1.")
C1 = 10
V1 = 5
V2 = 50
final_concentration = C1 * V1 / V2
dilution_factor = V2 / V1
print(f"Worked example: starting concentration {C1}, starting volume {V1} and final volume {V2} — final concentration {fmt(final_concentration)}, dilution factor {fmt(dilution_factor)}.")
print(f"Equation: final concentration = {C1} x {V1} / {V2} = {fmt(final_concentration)}.")
