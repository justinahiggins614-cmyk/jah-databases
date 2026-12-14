"""Demo program for the Molarity Calculator Database (molarity-calculator-signature).
Run: python3 demo-molarity-calculator-signature.py
The calculator computes from the numbers given.
"""
# molarity-calculator-signature record 1: What A Molarity Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
moles = 2
litres = 4
molarity = moles / litres
millimolar = molarity * 1000
micromolar = molarity * 1000000
print(f"Worked example: moles {moles} and volume {litres} litres — molarity {fmt(molarity)} moles per litre, concentration {fmt(millimolar)} millimoles per litre, concentration {fmt(micromolar)} micromoles per litre.")
print(f"Equation: molarity = {moles} / {litres} = {fmt(molarity)}.")
