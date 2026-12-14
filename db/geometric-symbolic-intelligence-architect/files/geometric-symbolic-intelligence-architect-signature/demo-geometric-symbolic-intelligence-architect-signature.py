"""Demo program for the Geometric-Symbolic Intelligence Architect Database (geometric-symbolic-intelligence-architect-signature).
Run: python3 demo-geometric-symbolic-intelligence-architect-signature.py
"""
shapes = 3
sides_per_shape = 7
symbols_per_side = 2
total_symbols = shapes * sides_per_shape * symbols_per_side
shape_pairs = shapes * (shapes - 1) // 2
divisor = 2
links_per_pair = 2
total_links = shape_pairs * links_per_pair
print("shapes:", shapes)
print("shapes minus one:", shapes - 1)
print("sides per shape:", sides_per_shape)
print("symbols per side:", symbols_per_side)
print("divisor:", divisor)
print("total symbols:", total_symbols)
print("shape pairs:", shape_pairs)
print("links per pair:", links_per_pair)
print("total links:", total_links)
