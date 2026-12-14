"""Demo program for the Satellite Registry Generator Database (satellite-registry-generator-singularity-signature).
Run: python3 demo-satellite-registry-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 satellites")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 satellites: 46 rich satellites and 54 plain satellites; 0 on a server")
print("The generator reads 3 satellites")

