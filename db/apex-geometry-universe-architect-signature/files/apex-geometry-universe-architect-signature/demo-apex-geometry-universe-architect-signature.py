"""Demo program for the Apex Geometry Universe Architect Database (apex-geometry-universe-architect-signature).
Run: python3 demo-apex-geometry-universe-architect-signature.py
"""
record_number = 1
print("record number:", record_number)
dimensions = 6
base = 2
vertices = 2 ** dimensions
dimensions_minus_one = dimensions - 1
subtract_one = 1
edges = dimensions * 2 ** dimensions_minus_one
dimension_pairs = dimensions * dimensions_minus_one // 2
faces_exponent = dimensions - 2
faces = dimension_pairs * 2 ** faces_exponent
print("dimensions:", dimensions)
print("base:", base)
print("vertices:", vertices)
print("dimensions minus one:", dimensions_minus_one)
print("subtract one:", subtract_one)
print("edges:", edges)
print("dimension pairs:", dimension_pairs)
print("faces exponent:", faces_exponent)
print("faces:", faces)
