"""Demo program for the Beam Deflection Calculator Database (beam-deflection-calculator-signature).
Run: python3 demo-beam-deflection-calculator-signature.py
The calculator computes from the numbers given.
"""
# beam-deflection-calculator-signature record 1: What A Beam Deflection Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: simply supported beam, central point load; deflection = P x L^3 / (48 x E x I); slope = P x L^2 / (16 x E x I).")
P = 480
L = 2
E = 1000
I = 1
deflection = P * L ** 3 / (48 * E * I)
slope = P * L ** 2 / (16 * E * I)
print(f"Worked example: load {P}, length {L}, modulus {E} and moment of inertia {I} — deflection {fmt(deflection)}, slope at the end {fmt(slope)}.")
print(f"Equation: deflection = {P} x {L}^3 / (48 x {E} x {I}) = {fmt(deflection)}.")
