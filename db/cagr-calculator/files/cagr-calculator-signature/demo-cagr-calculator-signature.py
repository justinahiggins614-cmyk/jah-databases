"""Demo program for the CAGR Calculator Database (cagr-calculator-signature).
Run: python3 demo-cagr-calculator-signature.py
The calculator computes from the numbers given.
"""
# cagr-calculator-signature record 1: What A Compound Yearly Growth Rate Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
start = 10000
end = 20000
years = 10
growth_factor = end / start
cagr = growth_factor ** (1 / years) - 1
cagr_pct = cagr * 100
print(f"Worked example: starting value {start}, ending value {end}, years {years} — growth factor {fmt(growth_factor)}, yearly rate {fmt(cagr)}, yearly rate percent {fmt(cagr_pct)}.")
print(f"Equation: yearly rate = {start} to {end} over {years} years = {fmt(cagr_pct)}.")
