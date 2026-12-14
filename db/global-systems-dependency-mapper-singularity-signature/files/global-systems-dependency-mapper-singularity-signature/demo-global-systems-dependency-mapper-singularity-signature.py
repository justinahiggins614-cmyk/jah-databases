"""Demo program for the Global Systems Dependency Mapper Database (global-systems-dependency-mapper-singularity-signature).
Run: python3 demo-global-systems-dependency-mapper-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 dependencies")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 dependencies: 46 rich dependencies and 54 plain dependencies; 0 on a server")
print("The generator reads 3 dependencies")

