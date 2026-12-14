"""Demo program for the Oceanographic Data Generator Database (oceanographic-data-generator-singularity-signature).
Run: python3 demo-oceanographic-data-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 soundings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 soundings: 46 rich soundings and 54 plain soundings; 0 on a server")
print("The generator reads 3 soundings")

