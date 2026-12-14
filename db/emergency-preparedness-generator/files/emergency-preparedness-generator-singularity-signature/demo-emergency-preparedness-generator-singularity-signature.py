"""Demo program for the Emergency Preparedness Generator Database (emergency-preparedness-generator-singularity-signature).
Run: python3 demo-emergency-preparedness-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 kits")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 kits: 46 rich kits and 54 plain kits; 0 on a server")
print("The generator reads 3 kits")

