"""Demo program for the Atmospheric Digital Twin Generator Database (atmospheric-digital-twin-generator-singularity-signature).
Run: python3 demo-atmospheric-digital-twin-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 twins")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 twins: 46 rich twins and 54 plain twins; 0 on a server")
print("The generator reads 3 twins")

