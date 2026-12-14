"""Demo program for the Spacecraft Power Architecture Generator Database (spacecraft-power-architecture-generator-singularity-signature).
Run: python3 demo-spacecraft-power-architecture-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 buses")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 buses: 46 rich buses and 54 plain buses; 0 on a server")
print("The generator reads 3 buses")

