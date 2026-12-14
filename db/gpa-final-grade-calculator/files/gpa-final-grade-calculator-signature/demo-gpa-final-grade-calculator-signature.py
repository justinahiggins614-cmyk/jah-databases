"""Demo program for the GPA Calculator + Final Grade Calculator Mix Database (gpa-final-grade-calculator-signature).
Run: python3 demo-gpa-final-grade-calculator-signature.py
The calculator computes from the numbers given.
"""
# gpa-final-grade-calculator-signature record 1: What A GPA Calculator + Final Grade Calculator Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
credits = 12
grade_points = 42
current_grade = 40
final_weight = 0.25
desired_grade = 45
gpa = grade_points / credits
final_needed = (desired_grade - current_grade * (1 - final_weight)) / final_weight
max_course_grade = current_grade * (1 - final_weight) + 100 * final_weight
print(f"Worked example: credits {credits}, grade points {grade_points}, current grade {current_grade}, final weight {final_weight} and desired grade {desired_grade} — grade point average {fmt(gpa)}, final score needed {fmt(final_needed)}, highest course grade {fmt(max_course_grade)}.")
print(f"Equation: final score needed = ({desired_grade} - {current_grade} x (1 - {final_weight})) / {final_weight} = {fmt(final_needed)}.")
