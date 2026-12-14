"""Demo program for the Molarity Calculator + Dilution Calculator Mix Database (molarity-dilution-calculator-signature).
Run: python3 demo-molarity-dilution-calculator-signature.py
The calculator computes from the numbers given.
"""
# molarity-dilution-calculator-signature record 1: What A Molarity Calculator + Dilution Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
M1 = 1
V1 = 10
V2 = 100
final_molarity = M1 * V1 / V2
dilution_factor = V2 / V1
moles = M1 * V1 / 1000
print(f"Worked example: stock molarity {M1} moles per litre, stock volume {V1} millilitres and final volume {V2} millilitres — final molarity {fmt(final_molarity)} moles per litre, dilution factor {fmt(dilution_factor)}, moles {fmt(moles)}.")
print(f"Equation: final molarity = {M1} x {V1} / {V2} = {fmt(final_molarity)}.")
