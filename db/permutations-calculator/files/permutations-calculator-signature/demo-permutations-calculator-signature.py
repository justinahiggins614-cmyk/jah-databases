"""Demo program for the Permutations Calculator Database (permutations-calculator-signature).
Run: python3 demo-permutations-calculator-signature.py
The calculator computes from the numbers given.
"""
# permutations-calculator-signature record 1: What A Permutations Calculator Is
import math
def fmt(v):
    return f"{v:.5f}" if isinstance(v, float) else str(v)
n = 5
r = 2
permutations = math.perm(n, r)
left_out = n - r
print(f"Worked example: order {r} from {n} items — permutations {fmt(permutations)}, left out {fmt(left_out)}.")
print(f"Equation: permutations = {n}! / ({n} - {r})! = {fmt(permutations)}.")
