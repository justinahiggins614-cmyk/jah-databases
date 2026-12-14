"""Demo program for the Tile Calculator + Grout Calculator Mix Database (tile-grout-calculator-signature).
Run: python3 demo-tile-grout-calculator-signature.py
The calculator computes from the numbers given.
"""
# tile-grout-calculator-signature record 1: What A Tile Calculator + Grout Calculator Mix Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
floor_length = 4
floor_width = 3
tile_side = 0.3
floor_area = floor_length * floor_width
tiles_exact = floor_area / (tile_side * tile_side)
tiles_needed = math.ceil(tiles_exact * 1.1)
grout_kg = floor_area * 0.4
print(f"Worked example: floor length {floor_length} metres, floor width {floor_width} metres and tile side {tile_side} metres — floor area {fmt(floor_area)}, exact tiles {fmt(tiles_exact)}, tiles needed {fmt(tiles_needed)}, grout {fmt(grout_kg)} kilograms.")
print(f"Equation: tiles needed = ceiling of {floor_length} x {floor_width} / {tile_side}^2 x 1.1 = {fmt(tiles_needed)}.")
