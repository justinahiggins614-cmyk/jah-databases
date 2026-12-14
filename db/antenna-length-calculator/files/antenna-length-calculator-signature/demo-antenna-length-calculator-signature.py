"""Demo program for the Antenna Length Calculator Database (antenna-length-calculator-signature).
Run: python3 demo-antenna-length-calculator-signature.py
The calculator computes from the numbers given.
"""
# antenna-length-calculator-signature record 1: What An Antenna Length Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: c = 299.792458 metres per microsecond; velocity factor 1 in free space.")
def _antn(i):
    f, vf = i["f"], i["vf"]
    if f <= 0:
        return None, "Frequency must be greater than zero."
    c = 299.792458
    return {"quarter_wave": c * vf / (4.0 * f), "half_wave": c * vf / (2.0 * f),
            "full_wave": c * vf / f}, None
f = 100
vf = 0.95
res, err = _antn({'f': f, 'vf': vf})
quarter_wave = res['quarter_wave']
half_wave = res['half_wave']
full_wave = res['full_wave']
print(f"Worked example: frequency {f} megahertz and velocity factor {vf} — quarter-wave length {fmt(quarter_wave)} metres, half-wave length {fmt(half_wave)} metres, full-wave length {fmt(full_wave)} metres.")
print(f"Equation: quarter-wave length = 299.792458 x {vf} / (4 x {f}) = {fmt(quarter_wave)}.")
