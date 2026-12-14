"""Demo program for the Pressure Calculator Database (pressure-calculator-signature).
Run: python3 demo-pressure-calculator-signature.py
The calculator computes from the numbers given.
"""
# pressure-calculator-signature record 1: What A Pressure Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
pascals = 101325
kilopascals = pascals / 1000
bar = pascals / 100000
psi = pascals / 6894.76
atmospheres = pascals / 101325
print(f"Worked example: pressure {pascals} pascals — kilopascals {fmt(kilopascals)}, bar {fmt(bar)}, psi {fmt(psi)}, atmospheres {fmt(atmospheres)}.")
print(f"Equation: atmospheres = {pascals} / 101325 = {fmt(atmospheres)}.")
