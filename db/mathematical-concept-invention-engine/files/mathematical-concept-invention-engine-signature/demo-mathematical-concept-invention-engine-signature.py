"""Demo program for the Mathematical Concept Invention Engine Database (mathematical-concept-invention-engine-signature).
Run: python3 demo-mathematical-concept-invention-engine-signature.py
"""
primitives = 4
pairs = primitives * (primitives - 1) // 2
divisor = 2
rejected = 3
accepted = pairs - rejected
print("primitives:", primitives)
print("primitives minus one:", primitives - 1)
print("divisor:", divisor)
print("pairs:", pairs)
print("rejected:", rejected)
print("accepted:", accepted)
