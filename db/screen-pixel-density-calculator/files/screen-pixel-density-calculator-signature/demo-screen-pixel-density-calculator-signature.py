"""Demo program for the Screen Pixel Density Calculator Database (screen-pixel-density-calculator-signature).
Run: python3 demo-screen-pixel-density-calculator-signature.py
The calculator computes from the numbers given.
"""
# screen-pixel-density-calculator-signature record 1: What A Screen Pixel Density Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
width_px = 1920
height_px = 1080
diagonal_in = 24
diagonal_pixels = math.sqrt(width_px ** 2 + height_px ** 2)
ppi = diagonal_pixels / diagonal_in
total_pixels = width_px * height_px
print(f"Worked example: width {width_px} pixels, height {height_px} pixels and diagonal {diagonal_in} inches — pixels per inch {fmt(ppi)}, total pixels {fmt(total_pixels)}, diagonal pixels {fmt(diagonal_pixels)}.")
print(f"Equation: pixels per inch = sqrt({width_px}^2 + {height_px}^2) / {diagonal_in} = {fmt(ppi)}.")
