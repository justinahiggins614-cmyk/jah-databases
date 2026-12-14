"""Demo program for the Ingredient Converter Database (ingredient-converter-signature).
Run: python3 demo-ingredient-converter-signature.py
The calculator computes from the numbers given.
"""
# ingredient-converter-signature record 1: What An Ingredient Converter Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
cups = 2
density = 120
grams = cups * density
tbsp = cups * 16
ml = cups * 236.588
print(f"Worked example: amount {cups} cups and density {density} grams per cup — weight {fmt(grams)} grams, {fmt(tbsp)} tablespoons, {fmt(ml)} millilitres.")
print(f"Equation: weight = {cups} x {density} = {fmt(grams)} grams.")
