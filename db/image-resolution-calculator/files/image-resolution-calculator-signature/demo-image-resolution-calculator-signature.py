"""Demo program for the Image Resolution Calculator Database (image-resolution-calculator-signature).
Run: python3 demo-image-resolution-calculator-signature.py
The calculator computes from the numbers given.
"""
# image-resolution-calculator-signature record 1: What An Image Resolution Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
print("Constants: megapixels = width in pixels x height in pixels / 1000000; aspect ratio = width / height.")
width_px = 4000
height_px = 3000
megapixels = width_px * height_px / 1000000
aspect_ratio = width_px / height_px
print(f"Worked example: width {width_px} pixels and height {height_px} pixels — megapixels {fmt(megapixels)}, aspect ratio {fmt(aspect_ratio)}.")
print(f"Equation: megapixels = {width_px} x {height_px} / 1000000 = {fmt(megapixels)}.")
