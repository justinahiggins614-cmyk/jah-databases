"""Demo program for the Macro Calculator Database (macro-calculator-signature).
Run: python3 demo-macro-calculator-signature.py
The calculator computes from the numbers given.
Informational only — not a diagnosis, not medical advice, no dosing.
"""
# macro-calculator-signature record 1: What A Macro Calculator Is
import math
from datetime import date, timedelta
REF_DATE = date(2026, 1, 1)
def dstr(d):
    return (REF_DATE + timedelta(days=int(round(d)))).isoformat()
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight = 70
height = 175
age = 30
activity = 1.55
sex = 1
bmr = 10 * weight + 6.25 * height - 5 * age + (5 if sex == 1 else -161)
tdee = bmr * activity
protein = 0.30 * tdee / 4
carbs = 0.40 * tdee / 4
fat = 0.30 * tdee / 9
print(f"Worked example: weight {weight} kilograms, height {height} centimetres, age {age} years, activity factor {activity}, sex {sex} — basal metabolic rate {fmt(bmr)} kilocalories a day, total daily energy {fmt(tdee)} kilocalories a day, protein {fmt(protein)} grams a day, carbohydrate {fmt(carbs)} grams a day, fat {fmt(fat)} grams a day.")
print(f"Equation: bmr = 10 x {weight} + 6.25 x {height} - 5 x {age} = {fmt(bmr)}; tdee = bmr x {activity} = {fmt(tdee)}; protein 30 percent over 4, carbohydrate 40 percent over 4, fat 30 percent over 9.")
