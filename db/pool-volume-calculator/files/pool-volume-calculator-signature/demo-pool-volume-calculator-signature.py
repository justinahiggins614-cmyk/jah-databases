"""Demo program for the Pool Volume Calculator Database (pool-volume-calculator-signature).
Run: python3 demo-pool-volume-calculator-signature.py
The calculator computes from the numbers given.
"""
# pool-volume-calculator-signature record 1: What A Pool Volume Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 20
width = 10
depth = 5
volume_cuft = length * width * depth
gallons = volume_cuft * 7.48052
liters = volume_cuft * 28.3168
print(f"Worked example: length {length}, width {width} and depth {depth} — volume {fmt(volume_cuft)} cubic feet, gallons {fmt(gallons)}, litres {fmt(liters)}.")
print(f"Equation: gallons = {length} x {width} x {depth} x 7.48052 = {fmt(gallons)}.")
