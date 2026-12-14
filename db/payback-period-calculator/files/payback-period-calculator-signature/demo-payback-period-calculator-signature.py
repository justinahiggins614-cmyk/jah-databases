"""Demo program for the Payback Period Calculator Database (payback-period-calculator-signature).
Run: python3 demo-payback-period-calculator-signature.py
The calculator computes from the numbers given.
"""
# payback-period-calculator-signature record 1: What A Payback Period Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
investment = 12000
inflow = 3000
payback_years = investment / inflow
payback_months = (investment / inflow) * 12
print(f"Worked example: initial investment {investment} and annual cash inflow {inflow} — payback period {fmt(payback_years)} years, payback period in months {fmt(payback_months)} months.")
print(f"Equation: payback period = {investment} / {inflow} = {fmt(payback_years)}.")
