"""Demo program for the Investment Calculator Database (investment-calculator-signature).
Run: python3 demo-investment-calculator-signature.py
The calculator computes from the numbers given.
"""
# investment-calculator-signature record 1: What An Investment Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _gcd(a, b):
    a, b = abs(int(a)), abs(int(b))
    while b:
        a, b = b, a % b
    return a
principal = 1000
rate = 5
years = 10
future_value = principal * (1 + rate / 100) ** years
interest = future_value - principal
first_year = principal * rate / 100
print(f"Worked example: principal {principal} dollars at {rate} percent for {years} years — future value {fmt(future_value)} dollars, interest earned {fmt(interest)} dollars, first-year interest {fmt(first_year)} dollars.")
print(f"Equation: future value = {principal} x (1 + {rate} / 100)^{years} = {fmt(future_value)} dollars.")
