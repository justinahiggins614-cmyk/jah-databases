"""Demo program for the Home Affordability Calculator Database (home-affordability-calculator-signature).
Run: python3 demo-home-affordability-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# home-affordability-calculator-signature record 1: What A Home Affordability Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
income = 120000
down = 50000
rate = 6
years = 30
max_payment = income / 12 * 0.28
max_loan = max_payment * ((1 + rate / 100 / 12) ** (years * 12) - 1) / ((rate / 100 / 12) * (1 + rate / 100 / 12) ** (years * 12)) if rate != 0 else max_payment * years * 12
max_price = max_loan + down
print(f"Worked example: annual income {income}, down payment {down}, rate {rate} percent and {years} years — maximum monthly payment ${fmt(max_payment)}, maximum loan ${fmt(max_loan)}, maximum home price ${fmt(max_price)}.")
print(f"Equation: maximum home price = {fmt(max_price)}.")
