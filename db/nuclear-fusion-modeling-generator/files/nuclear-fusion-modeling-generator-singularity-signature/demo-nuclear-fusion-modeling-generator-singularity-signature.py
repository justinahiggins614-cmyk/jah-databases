"""Demo program for the Nuclear Fusion Modeling Generator Database (nuclear-fusion-modeling-generator-singularity-signature).
Run: python3 demo-nuclear-fusion-modeling-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 fusions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 fusions: 46 rich fusions and 54 plain fusions; 0 on a server")
print("The generator reads 3 fusions")

