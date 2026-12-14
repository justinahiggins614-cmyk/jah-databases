"""Demo program for the Employee Cost Calculator Database (employee-cost-calculator-signature).
Run: python3 demo-employee-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# employee-cost-calculator-signature record 1: What An Employee Cost Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _ecmp(i):
    salary, benefits, overhead = i["salary"], i["benefits"], i["overhead"]
    benefits_cost = salary * benefits / 100.0
    return {"benefits_cost": benefits_cost,
            "total_cost": salary + benefits_cost + overhead}, None
salary = 60000
benefits = 20
overhead = 5000
res, err = _ecmp({'salary': salary, 'benefits': benefits, 'overhead': overhead})
benefits_cost = res['benefits_cost']
total_cost = res['total_cost']
print(f"Worked example: salary {salary} dollars, benefits {benefits} percent, overhead {overhead} dollars — benefits cost {fmt(benefits_cost)} dollars, total employee cost {fmt(total_cost)} dollars.")
print(f"Equation: total employee cost = {salary} plus benefits plus {overhead} = {fmt(total_cost)}.")
