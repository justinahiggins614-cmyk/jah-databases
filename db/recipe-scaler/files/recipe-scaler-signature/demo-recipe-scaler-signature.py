"""Demo program for the Recipe Scaler Database (recipe-scaler-signature).
Run: python3 demo-recipe-scaler-signature.py
The calculator computes from the numbers given.
"""
# recipe-scaler-signature record 1: What A Recipe Scaler Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
orig = 4
desired = 8
amount = 2
factor = desired / orig if orig > 0 else 0
scaled = amount * factor
per_serving = amount / orig if orig > 0 else 0
print(f"Worked example: original servings {orig}, desired servings {desired} and amount {amount} cups — scale factor {fmt(factor)}, scaled amount {fmt(scaled)} cups, amount per serving {fmt(per_serving)} cups.")
print(f"Equation: scale factor = {desired} / {orig} = {fmt(factor)}.")
