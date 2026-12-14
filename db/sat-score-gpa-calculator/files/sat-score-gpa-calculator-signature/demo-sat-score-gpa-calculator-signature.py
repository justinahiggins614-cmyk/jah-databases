"""Demo program for the SAT Score Calculator + GPA Calculator Mix Database (sat-score-gpa-calculator-signature).
Run: python3 demo-sat-score-gpa-calculator-signature.py
The calculator computes from the numbers given.
"""
# sat-score-gpa-calculator-signature record 1: What A SAT Score Calculator + GPA Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
sat = 1200
earned = 85
total = 100
sat_percent = sat / 1600 * 100
gpa = earned / total * 4
percent = earned / total * 100
print(f"Worked example: SAT total score {sat}, grade points earned {earned} and grade points possible {total} — SAT percent {fmt(sat_percent)}, grade point average {fmt(gpa)}, grade percent {fmt(percent)}.")
print(f"Equation: SAT percent = {sat} / 1600 x 100 = {fmt(sat_percent)}.")
