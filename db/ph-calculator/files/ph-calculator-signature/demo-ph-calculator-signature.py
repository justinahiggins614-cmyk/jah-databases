"""Demo program for the pH Calculator Database (ph-calculator-signature).
Run: python3 demo-ph-calculator-signature.py
The calculator computes from the numbers given.
"""
# ph-calculator-signature record 1: What A pH Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: pH = -log10[H+]; pH + pOH = 14.")
H = 0.001
ph = -math.log10(H) or 0.0
poh = 14 - ph
print(f"Worked example: hydrogen ion concentration {H} — pH {fmt(ph)}, pOH {fmt(poh)}.")
print(f"Equation: pH = -log10({H}) = {fmt(ph)}.")
