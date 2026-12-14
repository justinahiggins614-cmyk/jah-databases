"""Demo program for the Paint Calculator + Wallpaper Calculator Mix Database (paint-wallpaper-calculator-signature).
Run: python3 demo-paint-wallpaper-calculator-signature.py
The calculator computes from the numbers given.
"""
# paint-wallpaper-calculator-signature record 1: What A Paint Calculator + Wallpaper Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
wall_length = 5
wall_height = 2.5
coats = 2
price_per_litre = 25
wall_area = wall_length * wall_height
paint_litres = wall_area * coats / 10
paint_cost = paint_litres * price_per_litre
rolls_needed = math.ceil(wall_area / 5)
print(f"Worked example: wall length {wall_length} metres, wall height {wall_height} metres, {coats} coats and price {price_per_litre} dollars per litre — wall area {fmt(wall_area)}, paint litres {fmt(paint_litres)}, paint cost {fmt(paint_cost)}, rolls needed {fmt(rolls_needed)}.")
print(f"Equation: paint litres = {wall_length} x {wall_height} x {coats} / 10 = {fmt(paint_litres)}.")
