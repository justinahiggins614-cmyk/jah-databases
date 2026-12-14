"""Demo program for the Calorie Calculator + Macro Calculator Mix Database (calorie-macro-calculator-signature).
Run: python3 demo-calorie-macro-calculator-signature.py
The calculator computes from the numbers given.
"""
# calorie-macro-calculator-signature record 1: What A Calorie Calculator + Macro Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
calories = 2000
protein_pct = 20
carb_pct = 25
protein_g = calories * protein_pct / 100 / 4
carb_g = calories * carb_pct / 100 / 4
fat_g = calories * (100 - protein_pct - carb_pct) / 100 / 9
print(f"Worked example: daily calories {calories}, protein share {protein_pct} percent and carbohydrate share {carb_pct} percent — protein {fmt(protein_g)} grams, carbohydrate {fmt(carb_g)} grams, fat {fmt(fat_g)} grams.")
print(f"Equation: protein grams = {calories} x {protein_pct} / 100 / 4 = {fmt(protein_g)}.")
