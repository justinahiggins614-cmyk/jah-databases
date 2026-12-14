"""Demo program for the Fertilizer Calculator Database (fertilizer-calculator-signature).
Run: python3 demo-fertilizer-calculator-signature.py
The calculator computes from the numbers given.
"""
# fertilizer-calculator-signature record 1: What A Fertilizer Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: total fertilizer = area x application rate; nitrogen = total fertilizer x nitrogen percent / 100.")
area = 2
rate = 200
n_pct = 20
total_fertilizer = area * rate
nitrogen = total_fertilizer * n_pct / 100
print(f"Worked example: area {area}, application rate {rate} and nitrogen percent {n_pct} — total fertilizer {fmt(total_fertilizer)}, nitrogen {fmt(nitrogen)}.")
print(f"Equation: nitrogen = {fmt(total_fertilizer)} x {n_pct} / 100 = {fmt(nitrogen)}.")
