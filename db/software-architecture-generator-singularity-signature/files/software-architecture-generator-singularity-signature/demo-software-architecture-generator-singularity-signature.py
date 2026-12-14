"""Demo program for the Software Architecture Generator Database (software-architecture-generator-singularity-signature).
Run: python3 demo-software-architecture-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 modules")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 modules: 46 rich modules and 54 plain modules; 0 on a server")
print("The generator reads 3 modules")

