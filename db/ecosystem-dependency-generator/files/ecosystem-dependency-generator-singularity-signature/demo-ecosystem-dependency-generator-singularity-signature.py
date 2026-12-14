"""Demo program for the Ecosystem Dependency Generator Database (ecosystem-dependency-generator-singularity-signature).
Run: python3 demo-ecosystem-dependency-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 dependencies")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 dependencies: 46 rich dependencies and 54 plain dependencies; 0 on a server")
print("The generator reads 3 dependencies")

