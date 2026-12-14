"""Demo program for the Rent vs Buy Calculator Database (rent-vs-buy-calculator-signature).
Run: python3 demo-rent-vs-buy-calculator-signature.py
The calculator computes from the numbers given. All figures are demo figures, not a binding quote.
"""
# rent-vs-buy-calculator-signature record 1: What A Rent vs Buy Calculator Is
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
rent = 1500
price = 300000
down = 60000
rate = 6
years = 30
buy_payment = mp(max(price - down, 0), rate, years)
difference = buy_payment - rent
yearly = difference * 12
print(f"Worked example: monthly rent {rent}, home price {price}, down payment {down}, rate {rate} percent and {years} years — monthly buy payment ${fmt(buy_payment)}, monthly difference ${fmt(difference)}, yearly difference ${fmt(yearly)}.")
print(f"Equation: monthly difference = {fmt(difference)}.")
