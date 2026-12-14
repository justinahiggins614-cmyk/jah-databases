"""Demo program for the Algebraic Independence Research Engine Database (algebraic-independence-research-engine-signature).
Run: python3 demo-algebraic-independence-research-engine-signature.py
"""
label = "Algebraic independence search 25"
print("record:", label)
formula = "smallest_relation_residual()"
print("formula:", formula)
import math
import itertools
mons = [1.0, math.pi, math.e, math.pi*math.pi, math.pi*math.e, math.e*math.e]
bound = 2
best = None
best_c = None
for coeffs in itertools.product(range(-bound, bound + 1), repeat=6):
    if all(c == 0 for c in coeffs): continue
    s = sum(c*m for c, m in zip(coeffs, mons))
    if best is None or abs(s) < abs(best):
        best = s
        best_c = coeffs
resid = best
resid2 = math.fsum(c*m for c, m in zip(best_c, mons))
print("coefficient bound:", bound)
print("smallest residual:", resid)
print("coefficients:", best_c)
print("smallest residual second method:", resid2)
print("value:", resid)
print("second method value:", resid2)
print("methods agree:", abs(resid - resid2) < 0.000000000001)
