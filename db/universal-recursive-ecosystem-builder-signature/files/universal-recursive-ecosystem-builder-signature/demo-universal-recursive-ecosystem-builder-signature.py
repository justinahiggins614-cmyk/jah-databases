"""Demo program for the Universal Recursive Ecosystem Builder Database (universal-recursive-ecosystem-builder-signature).
Run: python3 demo-universal-recursive-ecosystem-builder-signature.py
"""
depth = 1
branching = 2
leaves = branching ** depth
nodes = (branching ** (depth + 1) - 1) // (branching - 1)
print("depth:", depth)
print("branching:", branching)
print("branching minus one:", branching - 1)
print("depth plus one:", depth + 1)
print("formula: nodes = (b^(d+1) - 1) / (b - 1)")
print("leaves:", leaves)
print("total nodes:", nodes)
