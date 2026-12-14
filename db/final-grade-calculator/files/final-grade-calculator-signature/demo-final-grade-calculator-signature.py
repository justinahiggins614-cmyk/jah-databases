"""Demo program for the Final Grade Calculator Database (final-grade-calculator-signature).
Run: python3 demo-final-grade-calculator-signature.py
The calculator computes from the numbers given.
"""
# final-grade-calculator-signature record 1: What A Final Grade Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _fgfl(i):
    current, weight, desired = i["current"], i["weight"], i["desired"]
    if weight <= 0:
        return None, "Final weight must be greater than zero."
    w = weight / 100.0
    current_points = current * (1.0 - w)
    needed = (desired - current_points) / w
    return {"current_points": current_points, "needed_score": needed}, None
current = 80
weight = 25
desired = 85
res, err = _fgfl({'current': current, 'weight': weight, 'desired': desired})
current_points = res['current_points']
needed_score = res['needed_score']
print(f"Worked example: current grade {current}, final weight {weight} percent, desired grade {desired} — current points {fmt(current_points)}, needed final score {fmt(needed_score)}.")
print(f"Equation: needed final score = ({desired} minus current points) over the final weight = {fmt(needed_score)}.")
