"""Demo program for the Split Bill Calculator Database (split-bill-calculator-signature).
Run: python3 demo-split-bill-calculator-signature.py
The calculator computes from the numbers given.
"""
# split-bill-calculator-signature record 1: What A Split Bill Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
def _sbsa(i):
    total, tip, people = i["total"], i["tip"], i["people"]
    if people <= 0:
        return None, "People must be greater than zero."
    tip_amount = total * tip / 100.0
    with_tip = total + tip_amount
    return {"tip_amount": tip_amount, "total_with_tip": with_tip,
            "per_person": with_tip / people}, None
total = 100
tip = 15
people = 4
res, err = _sbsa({'total': total, 'tip': tip, 'people': people})
tip_amount = res['tip_amount']
total_with_tip = res['total_with_tip']
per_person = res['per_person']
print(f"Worked example: bill total {total}, tip {tip} percent and people {people} — tip amount {fmt(tip_amount)}, total with tip {fmt(total_with_tip)}, share per person {fmt(per_person)}.")
print(f"Equation: share per person = ({total} + {total} x {tip} / 100) / {people} = {fmt(per_person)}.")
