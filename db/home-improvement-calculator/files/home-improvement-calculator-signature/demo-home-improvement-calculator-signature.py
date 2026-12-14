"""Demo program for the Home Improvement Calculator Database (home-improvement-calculator-signature).
Run: python3 demo-home-improvement-calculator-signature.py
The calculator computes from the numbers given.
"""
# home-improvement-calculator-signature record 1: What A Home Improvement Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
a = 200
c = 15
m = 500
labor = a * c
total = a * c + m
print(f"Worked example: area {a} square feet, cost {c} dollars per square foot and materials {m} dollars — labor cost {fmt(labor)} dollars, total cost {fmt(total)} dollars.")
print(f"Equation: total cost = {a} x {c} + {m} = {fmt(total)}.")
