"""Demo program for the Decibel Calculator Database (decibel-calculator-signature).
Run: python3 demo-decibel-calculator-signature.py
The calculator computes from the numbers given.
"""
# decibel-calculator-signature record 1: What A Decibel Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _dcbl(i):
    p1, p2 = i["p1"], i["p2"]
    if p1 <= 0 or p2 <= 0:
        return None, "Powers must be greater than zero."
    ratio = p2 / p1
    return {"db_power": 10 * math.log10(ratio),
            "db_amplitude": 20 * math.log10(ratio), "ratio": ratio}, None
p1 = 1
p2 = 10
res, err = _dcbl({'p1': p1, 'p2': p2})
db_power = res['db_power']
db_amplitude = res['db_amplitude']
ratio = res['ratio']
print(f"Worked example: first power {p1} watts, second power {p2} watts — power decibels {fmt(db_power)}, amplitude decibels {fmt(db_amplitude)}, ratio {fmt(ratio)}.")
print(f"Equation: power decibels = ten times the logarithm of {p2} over {p1} = {fmt(db_power)}.")
