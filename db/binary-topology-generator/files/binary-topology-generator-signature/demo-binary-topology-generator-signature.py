"""Demo program for the Binary Topology Generator Database (binary-topology-generator-signature).
Run: python3 demo-binary-topology-generator-signature.py
"""
subsets = [frozenset(j for j in range(6) if mask >> j & 1) for mask in range(64)]
open_sets = [s for s in subsets]
print("topology:", "discrete")
print("points:", 6)
print("subsets tested:", len(subsets))
print("open sets:", len(open_sets))
print("closed sets:", len(open_sets))
print("check: 2 to the points is", len(open_sets))
