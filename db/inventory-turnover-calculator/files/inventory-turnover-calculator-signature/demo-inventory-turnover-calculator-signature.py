"""Demo program for the Inventory Turnover Calculator Database (inventory-turnover-calculator-signature).
Run: python3 demo-inventory-turnover-calculator-signature.py
The calculator computes from the numbers given.
"""
# inventory-turnover-calculator-signature record 1: What An Inventory Turnover Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
cogs = 120000
avg_inventory = 30000
turnover = cogs / avg_inventory
turnover_monthly = (cogs / avg_inventory) / 12
print(f"Worked example: cost of goods sold {cogs} and average inventory {avg_inventory} — inventory turnover {fmt(turnover)} times per year, monthly turnover {fmt(turnover_monthly)} times per month.")
print(f"Equation: turnover = {cogs} / {avg_inventory} = {fmt(turnover)}.")
