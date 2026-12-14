"""Demo program for the Concrete Calculator + Paint Calculator Mix Database (concrete-paint-calculator-signature).
Run: python3 demo-concrete-paint-calculator-signature.py
The calculator computes from the numbers given.
"""
# concrete-paint-calculator-signature record 1: What A Concrete Calculator + Paint Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length_m = 5
width_m = 4
depth_m = 0.1
coats = 2
concrete_m3 = length_m * width_m * depth_m
concrete_bags = concrete_m3 * 40
paint_litres = length_m * width_m * coats / 10
print(f"Worked example: length {length_m} metres, width {width_m} metres, depth {depth_m} metres and coats {coats} — concrete {fmt(concrete_m3)} cubic metres, bags {fmt(concrete_bags)}, paint {fmt(paint_litres)} litres.")
print(f"Equation: concrete in cubic metres = {length_m} x {width_m} x {depth_m} = {fmt(concrete_m3)}.")
