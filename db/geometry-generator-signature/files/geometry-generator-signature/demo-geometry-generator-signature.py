"""Demo program for the Geometry Generator Database (geometry-generator-signature).
Run: python3 demo-geometry-generator-signature.py
"""
units = [1356, 904, 452]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 geometries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 geometries: 46 rich geometries and 54 plain geometries; 0 on a server")
print("The generator reads 3 geometries")

