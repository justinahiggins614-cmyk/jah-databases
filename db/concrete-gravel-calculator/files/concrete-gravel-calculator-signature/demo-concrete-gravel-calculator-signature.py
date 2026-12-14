"""Demo program for the Concrete Calculator + Gravel Calculator Mix Database (concrete-gravel-calculator-signature).
Run: python3 demo-concrete-gravel-calculator-signature.py
The calculator computes from the numbers given.
"""
# concrete-gravel-calculator-signature record 1: What A Concrete Calculator + Gravel Calculator Mix Is
import math
import datetime
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length_ft = 10
width_ft = 12
conc_depth_in = 4
gravel_depth_in = 2
conc_cuft = length_ft * width_ft * conc_depth_in / 12
concrete_cuyd = conc_cuft / 27
grav_cuft = length_ft * width_ft * gravel_depth_in / 12
gravel_cuyd = grav_cuft / 27
concrete_bags = conc_cuft / 0.6
total_cuyd = concrete_cuyd + gravel_cuyd
print(f"Worked example: length {length_ft} feet, width {width_ft} feet, concrete depth {conc_depth_in} inches and gravel depth {gravel_depth_in} inches — concrete {fmt(concrete_cuyd)} cubic yards, gravel {fmt(gravel_cuyd)} cubic yards, concrete bags {fmt(concrete_bags)}, total {fmt(total_cuyd)} cubic yards.")
print(f"Equation: concrete cubic yards = {length_ft} x {width_ft} x {conc_depth_in} / 12 / 27 = {fmt(concrete_cuyd)}.")
