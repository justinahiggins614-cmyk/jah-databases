"""Demo program for the Population Growth Calculator Database (population-growth-calculator-signature).
Run: python3 demo-population-growth-calculator-signature.py
The calculator computes from the numbers given.
"""
# population-growth-calculator-signature record 1: What A Population Growth Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
pop0 = 1000000
rate = 0.02
years = 10
future_population = pop0 * math.exp(rate * years)
growth = future_population - pop0
growth_percent = 0.0 if pop0 == 0 else (future_population / pop0 - 1) * 100
print(f"Worked example: starting population {pop0}, rate {rate} and years {years} — future population {fmt(future_population)}, growth {fmt(growth)}, growth {fmt(growth_percent)} percent.")
print(f"Equation: future population = {pop0} x e^({rate} x {years}) = {fmt(future_population)}.")
