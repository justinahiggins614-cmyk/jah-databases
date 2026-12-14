"""Demo program for the Depth of Field Calculator Database (depth-of-field-calculator-signature).
Run: python3 demo-depth-of-field-calculator-signature.py
The calculator computes from the numbers given.
"""
# depth-of-field-calculator-signature record 1: What A Depth of Field Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _dofd(i):
    f, N, c, s = i["f"], i["N"], i["c"], i["s"]
    if N <= 0:
        return None, "Aperture f-number must be greater than zero."
    if c <= 0:
        return None, "Circle of confusion must be greater than zero."
    H = f * f / (N * c) + f
    if s >= H:
        return None, "Subject distance must be less than the hyperfocal distance."
    near = s * (H - f) / (H + s - 2 * f)
    far = s * (H - f) / (H - s)
    return {"hyperfocal": H, "near_limit": near, "far_limit": far}, None
f = 50
N = 8
c = 0.03
s = 3000
res, err = _dofd({'f': f, 'N': N, 'c': c, 's': s})
hyperfocal = res['hyperfocal']
near_limit = res['near_limit']
far_limit = res['far_limit']
print(f"Worked example: focal length {f} millimetres, aperture f-number {N}, circle of confusion {c} millimetres and subject distance {s} millimetres — hyperfocal distance {fmt(hyperfocal)} millimetres, near limit {fmt(near_limit)} millimetres, far limit {fmt(far_limit)} millimetres.")
print(f"Equation: hyperfocal distance = {f} x {f} / ({N} x {c}) + {f} = {fmt(hyperfocal)}.")
