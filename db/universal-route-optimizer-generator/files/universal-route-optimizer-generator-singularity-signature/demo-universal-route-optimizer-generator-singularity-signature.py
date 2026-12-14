"""Demo program for The Universal Route Optimizer Generator Singularity Database (Signature) (universal-route-optimizer-generator-singularity-signature).
Run: python3 demo-universal-route-optimizer-generator-singularity-signature.py
"""
names = ['market', 'library', 'park']
vals = [12, 9, 6]
print(f"The optimizer reads {len(names)} legs: {names[0]}, {names[1]} and {names[2]}")
print(f"The legs hold {sum(vals)} miles in total")
print("Check: 3 legs: 12, 9, 6; total 27; average 9; largest 12; share 44 percent; range 6")
