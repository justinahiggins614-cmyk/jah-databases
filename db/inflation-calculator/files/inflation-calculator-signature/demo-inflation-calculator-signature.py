"""Demo program for the Inflation Calculator Database (inflation-calculator-signature).
Run: python3 demo-inflation-calculator-signature.py
The calculator computes from the numbers given.
"""
# inflation-calculator-signature record 1: What An Inflation Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
amount = 100
rate = 0.03
years = 10
future_price = amount * (1 + rate) ** years
purchasing_power = amount / (1 + rate) ** years
print(f"Worked example: amount {amount} at inflation rate {rate} for {years} years — future price {fmt(future_price)}, purchasing power {fmt(purchasing_power)}.")
print(f"Equation: future price = {amount} x (1 + {rate})^{years} = {fmt(future_price)}.")
