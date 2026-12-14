"""Demo program for the Geometric Invariant Discovery Engine Database (geometric-invariant-discovery-engine-signature).
Run: python3 demo-geometric-invariant-discovery-engine-signature.py
"""
record_number = 1
print("record number:", record_number)
sides = 5
vertices = sides
edges = sides
sides_minus_two = sides - 2
subtract_for_angle_sum = 2
degrees_per_triangle = 180
angle_sum = sides_minus_two * degrees_per_triangle
triangles = sides_minus_two
sides_minus_three = sides - 3
subtract_for_diagonals = 3
product = sides * sides_minus_three
divisor = 2
diagonals = product // divisor
print("sides:", sides)
print("vertices:", vertices)
print("edges:", edges)
print("sides minus two:", sides_minus_two)
print("subtract for angle sum:", subtract_for_angle_sum)
print("degrees per triangle:", degrees_per_triangle)
print("angle sum:", angle_sum)
print("triangles:", triangles)
print("sides minus three:", sides_minus_three)
print("subtract for diagonals:", subtract_for_diagonals)
print("product:", product)
print("divisor:", divisor)
print("diagonals:", diagonals)
