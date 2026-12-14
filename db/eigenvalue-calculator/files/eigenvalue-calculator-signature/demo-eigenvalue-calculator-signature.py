"""Demo program for the Eigenvalue Calculator Database (eigenvalue-calculator-signature).
Run: python3 demo-eigenvalue-calculator-signature.py
"""
import math
a, b, c, d = 1, 2, 3, 4
tr = a + d
det = a * d - b * c
disc = tr * tr - 4 * det
l1 = (tr + math.sqrt(disc)) / 2
l2 = (tr - math.sqrt(disc)) / 2
print(f"The eigenvalues of [[1, 2], [3, 4]] are {round(l1, 6)} and {round(l2, 6)}")
