"""Demo program for the Dice Roller Calculator Database (dice-roller-calculator-signature).
Run: python3 demo-dice-roller-calculator-signature.py
The calculator computes from the numbers given.
"""
# dice-roller-calculator-signature record 1: What A Dice Roller Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: one six-sided die averages 3.5.")
def _drdc(i):
    dice, sides, modifier = i["dice"], i["sides"], i["modifier"]
    if sides <= 0:
        return None, "Sides per die must be greater than zero."
    return {"minimum": dice * 1 + modifier, "maximum": dice * sides + modifier,
            "average": dice * (sides + 1) / 2.0 + modifier}, None
dice = 2
sides = 6
modifier = 0
res, err = _drdc({'dice': dice, 'sides': sides, 'modifier': modifier})
minimum = res['minimum']
maximum = res['maximum']
average = res['average']
print(f"Worked example: dice {dice}, sides per die {sides} and bonus {modifier} — lowest total {fmt(minimum)}, highest total {fmt(maximum)}, average total {fmt(average)}.")
print(f"Equation: average total = {dice} x ({sides} + 1) / 2 + {modifier} = {fmt(average)}.")
