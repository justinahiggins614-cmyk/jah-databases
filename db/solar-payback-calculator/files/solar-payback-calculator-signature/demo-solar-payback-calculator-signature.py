"""Demo program for the Solar Payback Calculator Database (solar-payback-calculator-signature).
Run: python3 demo-solar-payback-calculator-signature.py
The calculator computes from the numbers given.
"""
# solar-payback-calculator-signature record 1: What A Solar Payback Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: payback in years = system cost / annual savings; ten-year net savings = annual savings x 10 - system cost.")
system_cost = 15000
annual_savings = 1500
payback_years = system_cost / annual_savings if annual_savings else 0
ten_year_net = annual_savings * 10 - system_cost
print(f"Worked example: system cost {system_cost} and annual savings {annual_savings} — payback {fmt(payback_years)} years, ten-year net savings {fmt(ten_year_net)}.")
print(f"Equation: payback = {system_cost} / {annual_savings} = {fmt(payback_years)}.")
