"""Demo program for the Information Geometry Inventor Database (information-geometry-inventor).
Run: python3 demo-information-geometry-inventor.py
"""
points = 4
dimensions = 2
coordinates = points * dimensions
point_pairs = points * (points - 1) // 2
divisor = 2
samples_per_pair = 3
total_samples = point_pairs * samples_per_pair
print("points:", points)
print("points minus one:", points - 1)
print("dimensions:", dimensions)
print("divisor:", divisor)
print("coordinates:", coordinates)
print("point pairs:", point_pairs)
print("samples per pair:", samples_per_pair)
print("total samples:", total_samples)
