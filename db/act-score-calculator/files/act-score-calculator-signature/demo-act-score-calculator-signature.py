"""Demo program for the ACT Score Calculator Database (act-score-calculator-signature).
Run: python3 demo-act-score-calculator-signature.py
The calculator computes from the numbers given.
"""
# act-score-calculator-signature record 1: What An ACT Score Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _act(i):
    english, math_s, reading, science = i["english"], i["maths"], i["reading"], i["science"]
    mean = (english + math_s + reading + science) / 4.0
    return {"composite": math.floor(mean + 0.5), "average": mean}, None
english = 28
maths = 30
reading = 26
science = 32
res, err = _act({'english': english, 'maths': maths, 'reading': reading, 'science': science})
composite = res['composite']
average = res['average']
print(f"Worked example: English {english}, mathematics {maths}, reading {reading} and science {science} — composite score {fmt(composite)}, average {fmt(average)}.")
print(f"Equation: composite score = ({english} plus {maths} plus {reading} plus {science}) over four, rounded = {fmt(composite)}.")
