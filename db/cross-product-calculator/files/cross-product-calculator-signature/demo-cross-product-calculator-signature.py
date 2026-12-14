"""Demo program for the Cross Product Calculator Database (cross-product-calculator-signature).
Run: python3 demo-cross-product-calculator-signature.py
"""
u = [1, 2, 3]
v = [4, 5, 6]
c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
print(f"The cross product of [1, 2, 3] and [4, 5, 6] is {c}")
