"""Demo program for the Grade Calculator Database (grade-calculator-signature).
Run: python3 demo-grade-calculator-signature.py
The calculator computes from the numbers given.
"""
# grade-calculator-signature record 25: What A Grade Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _grca(i):
    earned, possible = i["earned"], i["possible"]
    if possible <= 0:
        return None, "Possible points must be greater than zero."
    percent = earned / possible * 100.0
    if percent >= 90:
        gpa = 4.0
    elif percent >= 80:
        gpa = 3.0
    elif percent >= 70:
        gpa = 2.0
    elif percent >= 60:
        gpa = 1.0
    else:
        gpa = 0.0
    return {"percent": percent, "gpa_points": gpa}, None
earned = 85
possible = 100
res, err = _grca({'earned': earned, 'possible': possible})
percent = res['percent']
gpa_points = res['gpa_points']
print(f"Worked example: earned points {earned} out of {possible} possible — percent {fmt(percent)}, grade points {fmt(gpa_points)} on the 4.0 scale.")
print(f"Equation: percent = {earned} over {possible} times one hundred = {fmt(percent)}.")
