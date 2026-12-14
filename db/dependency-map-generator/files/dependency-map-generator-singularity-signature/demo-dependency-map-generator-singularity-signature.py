"""Demo program for the Dependency Map Generator Database (dependency-map-generator-singularity-signature).
Run: python3 demo-dependency-map-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 edges")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 edges: 46 rich edges and 54 plain edges; 0 on a server")
print("The generator reads 3 edges")

