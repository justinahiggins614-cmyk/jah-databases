"""Demo program for the BMI Calculator + Water Intake Calculator Mix Database (bmi-water-intake-calculator-signature).
Run: python3 demo-bmi-water-intake-calculator-signature.py
The calculator computes from the numbers given.
"""
# bmi-water-intake-calculator-signature record 1: What A BMI Calculator + Water Intake Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
weight_kg = 70
height_cm = 175
activity_hours = 1
bmi = weight_kg / (height_cm / 100) ** 2
water_litres = weight_kg * 0.035 + activity_hours * 0.5
water_ml = water_litres * 1000
water_glasses = water_litres / 0.25
print(f"Worked example: weight {weight_kg} kilograms, height {height_cm} centimetres and {activity_hours} hours of exercise per day — body mass index {fmt(bmi)}, water {fmt(water_litres)} litres, water {fmt(water_ml)} millilitres, glasses of water {fmt(water_glasses)}.")
print(f"Equation: body mass index = {weight_kg} / ({height_cm} / 100)^2 = {fmt(bmi)}.")
