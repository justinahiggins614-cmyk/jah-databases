"""Demo program for the Matrix Inverse Calculator Database (matrix-inverse-calculator-signature).
Run: python3 demo-matrix-inverse-calculator-signature.py
"""
a, b, c, d = 1, 2, 3, 4
det = a * d - b * c
inv = [[d / det, -b / det], [-c / det, a / det]]
print(f"The inverse of [[1, 2], [3, 4]] is {inv}")
