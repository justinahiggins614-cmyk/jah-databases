"""Demo program for the Property Valuation Calculator Database (property-valuation-calculator-signature).
Run: python3 demo-property-valuation-calculator-signature.py
The calculator computes from the numbers given.
"""
# property-valuation-calculator-signature record 25: What A Property Valuation Calculator Is — Worked
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: property value = annual rent / (cap rate percent / 100); monthly rent = annual rent / 12 (income approach).")
annual_rent = 24000
cap_rate_pct = 6
value = annual_rent / (cap_rate_pct / 100)
monthly_rent = annual_rent / 12
print(f"Worked example: annual rent {annual_rent} and cap rate percent {cap_rate_pct} — property value {fmt(value)}, monthly rent {fmt(monthly_rent)}.")
print(f"Equation: property value = {annual_rent} / ({cap_rate_pct} / 100) = {fmt(value)}.")
