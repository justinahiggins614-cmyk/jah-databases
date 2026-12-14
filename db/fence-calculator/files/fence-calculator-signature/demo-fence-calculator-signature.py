"""Demo program for the Fence Calculator Database (fence-calculator-signature).
Run: python3 demo-fence-calculator-signature.py
The calculator computes from the numbers given.
"""
# fence-calculator-signature record 1: What A Fence Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
length = 100
panels_exact = length / 8
panels = math.ceil(panels_exact)
rails = panels * 2
print(f"Worked example: length {length} feet — exact panels {fmt(panels_exact)}, panels {fmt(panels)}, rails {fmt(rails)}.")
print(f"Equation: panels = {length} / 8 = {fmt(panels)}.")
