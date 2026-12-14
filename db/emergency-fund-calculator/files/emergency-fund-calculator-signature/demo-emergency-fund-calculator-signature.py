"""Demo program for the Emergency Fund Calculator Database (emergency-fund-calculator-signature).
Run: python3 demo-emergency-fund-calculator-signature.py
The calculator computes from the numbers given.
"""
# emergency-fund-calculator-signature record 1: What An Emergency Fund Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _efmr(i):
    expenses, months, savings, saving = i["expenses"], i["months"], i["savings"], i["saving"]
    target = expenses * months
    shortfall = target - savings
    if shortfall < 0:
        shortfall = 0.0
    if shortfall > 0 and saving <= 0:
        return None, "Monthly saving must be greater than zero to reach the goal."
    if shortfall == 0:
        goal = 0
    else:
        goal = math.ceil(shortfall / saving)
    return {"target": target, "shortfall": shortfall, "months_to_goal": goal}, None
expenses = 3000
months = 6
savings = 5000
saving = 500
res, err = _efmr({'expenses': expenses, 'months': months, 'savings': savings, 'saving': saving})
target = res['target']
shortfall = res['shortfall']
months_to_goal = res['months_to_goal']
print(f"Worked example: monthly expenses {expenses} dollars, months of cover {months}, savings held {savings} dollars, monthly saving {saving} dollars — target fund {fmt(target)} dollars, shortfall {fmt(shortfall)} dollars, months to reach the goal {fmt(months_to_goal)} months.")
print(f"Equation: target fund = {expenses} x {months} = {fmt(target)}.")
