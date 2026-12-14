"""Demo program for the Tile Calculator Database (tile-calculator-signature).
Run: python3 demo-tile-calculator-signature.py
The calculator computes from the numbers given.
"""
# tile-calculator-signature record 1: What A Tile Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 10
width = 10
tile_size = 12
area = length * width
tile_area = (tile_size / 12.0) * (tile_size / 12.0)
tiles = math.ceil(area / tile_area)
tiles_with_waste = math.ceil(area / tile_area + (area / tile_area) / 10.0)
print(f"Worked example: length {length} feet, width {width} feet and tile size {tile_size} inches — area {fmt(area)} square feet, tile area {fmt(tile_area)} square feet, tiles {fmt(tiles)}, tiles with waste {fmt(tiles_with_waste)}.")
print(f"Equation: tiles = {fmt(area)} / {fmt(tile_area)} = {fmt(tiles)}.")
