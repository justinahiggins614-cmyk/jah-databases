"""Demo program for the Recipe Scaler + Ingredient Converter Mix Database (recipe-scaler-ingredient-calculator-signature).
Run: python3 demo-recipe-scaler-ingredient-calculator-signature.py
The calculator computes from the numbers given.
"""
# recipe-scaler-ingredient-calculator-signature record 1: What A Recipe Scaler + Ingredient Converter Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
servings_from = 4
servings_to = 8
grams = 200
grams_per_cup = 125
scale_factor = servings_to / servings_from
scaled_grams = grams * scale_factor
cups = grams / grams_per_cup
scaled_cups = cups * scale_factor
print(f"Worked example: recipe makes {servings_from} servings, {servings_to} servings wanted, ingredient {grams} grams and {grams_per_cup} grams per cup — scale factor {fmt(scale_factor)}, scaled grams {fmt(scaled_grams)}, cups {fmt(cups)}, scaled cups {fmt(scaled_cups)}.")
print(f"Equation: scaled grams = {grams} x {servings_to} / {servings_from} = {fmt(scaled_grams)}.")
