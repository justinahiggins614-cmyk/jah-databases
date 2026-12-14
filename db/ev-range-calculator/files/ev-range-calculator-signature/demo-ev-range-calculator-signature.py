"""Demo program for the EV Range Calculator Database (ev-range-calculator-signature).
Run: python3 demo-ev-range-calculator-signature.py
The calculator computes from the numbers given.
"""
# ev-range-calculator-signature record 1: What An EV Range Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _ervr(i):
    battery, eff = i["battery_kwh"], i["efficiency"]
    if eff == 0:
        return None, "Efficiency must be greater than zero."
    rng = battery * eff
    return {"range_miles": rng, "range_km": rng * 1.60934,
            "kwh_per_100_miles": 100.0 / eff}, None
battery_kwh = 75
efficiency = 4
res, err = _ervr({'battery_kwh': battery_kwh, 'efficiency': efficiency})
range_miles = res['range_miles']
range_km = res['range_km']
kwh_per_100_miles = res['kwh_per_100_miles']
print(f"Worked example: battery {battery_kwh} kilowatt-hours at {efficiency} miles a kilowatt-hour — range {fmt(range_miles)} miles, range {fmt(range_km)} kilometres, energy {fmt(kwh_per_100_miles)} kilowatt-hours per hundred miles.")
print(f"Equation: range = {battery_kwh} kilowatt-hours x {efficiency} miles a kilowatt-hour = {fmt(range_miles)}.")
