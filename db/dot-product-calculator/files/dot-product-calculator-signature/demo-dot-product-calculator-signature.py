"""Demo program for the Dot Product Calculator Database (dot-product-calculator-signature).
Run: python3 demo-dot-product-calculator-signature.py
"""
u = [1, 2, 3]
v = [4, 5, 6]
dot = sum(a * b for a, b in zip(u, v))
print(f"The dot product of [1, 2, 3] and [4, 5, 6] is {dot}")
