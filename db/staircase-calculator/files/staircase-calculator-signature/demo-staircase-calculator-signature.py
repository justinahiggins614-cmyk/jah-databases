"""Demo program for the Staircase Calculator Database (staircase-calculator-signature).
Run: python3 demo-staircase-calculator-signature.py
The calculator computes from the numbers given.
"""
# staircase-calculator-signature record 1: What A Staircase Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
rise = 105
run = 120
steps = math.ceil(rise / 7.0)
riser_height = rise / steps if steps else 0
tread_depth = run / steps if steps else 0
print(f"Worked example: rise {rise} and run {run} — steps {fmt(steps)}, riser height {fmt(riser_height)} inches, tread depth {fmt(tread_depth)} inches.")
print(f"Equation: steps = ceil({rise} / 7) = {fmt(steps)}.")
