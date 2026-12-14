"""Demo program for the Refinance Calculator Database (refinance-calculator-signature).
Run: python3 demo-refinance-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# refinance-calculator-signature record 1: What A Refinance Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def mp(P, rate, years):
    n = years * 12
    i = rate / 100 / 12
    if i == 0:
        return P / n
    f = (1 + i) ** n
    return P * i * f / (f - 1)
balance = 200000
old_rate = 6
new_rate = 4
years = 30
old_payment = mp(balance, old_rate, years)
new_payment = mp(balance, new_rate, years)
saving = old_payment - new_payment
print(f"Worked example: balance {balance}, old rate {old_rate} percent, new rate {new_rate} percent and {years} years — old monthly payment ${fmt(old_payment)}, new monthly payment ${fmt(new_payment)}, monthly saving ${fmt(saving)}.")
print(f"Equation: monthly saving = {fmt(saving)}.")
