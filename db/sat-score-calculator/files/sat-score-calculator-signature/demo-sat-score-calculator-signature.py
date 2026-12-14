"""Demo program for the SAT Score Calculator Database (sat-score-calculator-signature).
Run: python3 demo-sat-score-calculator-signature.py
The calculator computes from the numbers given.
"""
# sat-score-calculator-signature record 1: What An SAT Score Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _sstc(i):
    reading_writing, math_s = i["reading_writing"], i["maths"]
    total = reading_writing + math_s
    return {"total": total, "average": total / 2.0}, None
reading_writing = 700
maths = 650
res, err = _sstc({'reading_writing': reading_writing, 'maths': maths})
total = res['total']
average = res['average']
print(f"Worked example: reading and writing {reading_writing} and math {maths} — total score {fmt(total)}, average section score {fmt(average)}.")
print(f"Equation: total score = {reading_writing} plus {maths} = {fmt(total)}.")
