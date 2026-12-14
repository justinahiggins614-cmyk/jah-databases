"""Demo program for the Mortgage Calculator + Closing Cost Calculator Mix Database (mortgage-closing-cost-calculator-signature).
Run: python3 demo-mortgage-closing-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# mortgage-closing-cost-calculator-signature record 1: What A Mortgage Calculator + Closing Cost Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
P = 300000
r = 0.06
n = 30
closing_pct = 3
monthly_payment = P * (r / 12) / (1 - (1 + r / 12) ** (-n * 12)) if r != 0 else P / (n * 12)
closing_cost = P * closing_pct / 100
total_cost = monthly_payment * n * 12 + closing_cost
print(f"Worked example: principal {P} dollars, annual rate {r}, term {n} years and closing cost rate {closing_pct} percent — monthly payment {fmt(monthly_payment)} dollars, closing cost {fmt(closing_cost)} dollars, total cost {fmt(total_cost)} dollars.")
print(f"Equation: monthly payment = {P} x (r/12) / (1 - (1 + r/12)^(-n x 12)) = {fmt(monthly_payment)}.")
