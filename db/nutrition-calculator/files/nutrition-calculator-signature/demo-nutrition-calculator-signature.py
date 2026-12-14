"""Demo program for the Nutrition Calculator Database (nutrition-calculator-signature).
Run: python3 demo-nutrition-calculator-signature.py
The calculator computes from the numbers given.
"""
# nutrition-calculator-signature record 1: What A Nutrition Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: protein 4 calories per gram; carbohydrates 4 calories per gram; fat 9 calories per gram; percent = part x 100 / whole.")
protein_g = 20
carbs_g = 30
fat_g = 10
calories = 4 * protein_g + 4 * carbs_g + 9 * fat_g
protein_percent = 0.0 if calories == 0 else 4 * protein_g / calories * 100
print(f"Worked example: protein {protein_g} grams, carbohydrates {carbs_g} grams and fat {fat_g} grams — calories {fmt(calories)}, protein percent {fmt(protein_percent)}.")
print(f"Equation: calories = 4 x {protein_g} + 4 x {carbs_g} + 9 x {fat_g} = {fmt(calories)}.")
