"""Demo program for the Manufacturing Cost Calculator Database (manufacturing-cost-calculator-signature).
Run: python3 demo-manufacturing-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# manufacturing-cost-calculator-signature record 1: What A Manufacturing Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: labor cost = labor hours x labor rate; overhead cost = (material cost + labor cost) x overhead percent / 100; total cost = material cost + labor cost + overhead cost.")
material_cost = 100
labor_hours = 5
labor_rate = 20
overhead_pct = 10
labor_cost = labor_hours * labor_rate
overhead_cost = (material_cost + labor_cost) * overhead_pct / 100
total_cost = material_cost + labor_cost + overhead_cost
print(f"Worked example: material cost {material_cost}, labor hours {labor_hours}, labor rate {labor_rate} and overhead percent {overhead_pct} — labor cost {fmt(labor_cost)}, overhead cost {fmt(overhead_cost)}, total cost {fmt(total_cost)}.")
print(f"Equation: total cost = {material_cost} + {labor_hours} x {labor_rate} + overhead = {fmt(total_cost)}.")
