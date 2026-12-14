"""Demo program for the Test Score Calculator + Grade Calculator Mix Database (test-score-grade-calculator-signature).
Run: python3 demo-test-score-grade-calculator-signature.py
The calculator computes from the numbers given.
"""
# test-score-grade-calculator-signature record 1: What A Test Score Calculator + Grade Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
earned = 85
total = 100
percent = earned / total * 100
grade_points = percent / 25
points_lost = total - earned
print(f"Worked example: earned {earned} points out of {total} points — percent {fmt(percent)}, grade points {fmt(grade_points)}, points lost {fmt(points_lost)}.")
print(f"Equation: percent = {earned} / {total} x 100 = {fmt(percent)}.")
