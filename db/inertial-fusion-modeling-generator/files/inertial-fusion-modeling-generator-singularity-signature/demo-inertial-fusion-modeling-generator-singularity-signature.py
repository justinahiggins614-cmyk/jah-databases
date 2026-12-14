"""Demo program for the Inertial Fusion Modeling Generator Database (inertial-fusion-modeling-generator-singularity-signature).
Run: python3 demo-inertial-fusion-modeling-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 fusions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 fusions: 46 rich fusions and 54 plain fusions; 0 on a server")
print("The generator reads 3 fusions")

