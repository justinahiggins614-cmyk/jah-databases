"""Demo program for the College Cost Calculator Database (college-cost-calculator-signature).
Run: python3 demo-college-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# college-cost-calculator-signature record 1: What A College Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _cclg(i):
    tuition, years, increase = i["tuition"], i["years"], i["increase"]
    n = int(round(years))
    if n <= 0:
        return {"total_cost": 0.0, "first_year": tuition, "last_year": 0.0}, None
    total = 0.0
    last = tuition
    for k in range(n):
        c = tuition * (1.0 + increase / 100.0) ** k
        total += c
        last = c
    return {"total_cost": total, "first_year": tuition, "last_year": last}, None
tuition = 20000
years = 4
increase = 3
res, err = _cclg({'tuition': tuition, 'years': years, 'increase': increase})
total_cost = res['total_cost']
first_year = res['first_year']
last_year = res['last_year']
print(f"Worked example: first-year tuition {tuition} dollars, years of college {years}, annual increase {increase} percent — total cost {fmt(total_cost)} dollars, first-year cost {fmt(first_year)} dollars, last-year cost {fmt(last_year)} dollars.")
print(f"Equation: total cost from first-year tuition {tuition} over {years} years = {fmt(total_cost)}.")
