"""Demo program for the Autonomous Astronomy Laboratory Builder Database (autonomous-astronomy-laboratory-builder-signature).
Run: python3 demo-autonomous-astronomy-laboratory-builder-signature.py
"""
def _fmt(v):
    if v == int(v):
        return str(int(v))
    return ("%.6f" % v).rstrip("0").rstrip(".")
def _fmt_sig(v):
    return "%.6g" % v
import math
axis = 2.2
axis_cubed = axis * axis * axis
period = math.sqrt(axis_cubed)
days_per_year = 365.25
period_days = period * days_per_year
print("semi-major axis:", _fmt(axis))
print("axis cubed:", _fmt(axis_cubed))
print("orbital period:", _fmt_sig(period))
print("days per year:", _fmt(days_per_year))
print("period in days:", _fmt(period_days))
print("final value:", _fmt_sig(period))
print("error bound: 5e-06")
