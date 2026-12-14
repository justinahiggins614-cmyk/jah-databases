"""Demo program for the GPA Calculator Database (gpa-calculator-signature).
Run: python3 demo-gpa-calculator-signature.py
The calculator computes from the numbers given.
"""
# gpa-calculator-signature record 25: What A GPA Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _gpa(i):
    pts = i["g1"] * i["c1"] + i["g2"] * i["c2"] + i["g3"] * i["c3"] + i["g4"] * i["c4"]
    hrs = i["c1"] + i["c2"] + i["c3"] + i["c4"]
    for g in (i["g1"], i["g2"], i["g3"], i["g4"]):
        if g > 4:
            return None, "A grade point must not be above four."
    for c in (i["c1"], i["c2"], i["c3"], i["c4"]):
        if c > 6:
            return None, "Credit hours must not be above six."
    if hrs <= 0:
        return None, "Total credit hours must be above zero."
    return {"gpa": pts / hrs, "total_points": pts, "total_credits": hrs}, None
g1 = 2
c1 = 3
g2 = 1
c2 = 3
g3 = 2
c3 = 3
g4 = 1
c4 = 3
res, err = _gpa({'g1': g1, 'c1': c1, 'g2': g2, 'c2': c2, 'g3': g3, 'c3': c3, 'g4': g4, 'c4': c4})
gpa = res['gpa']
total_points = res['total_points']
total_credits = res['total_credits']
print(f"Worked example: grade points {g1}, {g2}, {g3} and {g4} with hours {c1}, {c2}, {c3} and {c4} — grade point average {fmt(gpa)}, total points {fmt(total_points)}, total credit hours {fmt(total_credits)}.")
print(f"Equation: grade point average = points {g1} x {c1} plus {g2} x {c2} plus {g3} x {c3} plus {g4} x {c4}, over hours {c1} plus {c2} plus {c3} plus {c4} = {fmt(gpa)}.")
