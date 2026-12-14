"""Demo program for the Digital Archive Generator Database (digital-archive-generator-singularity-signature).
Run: python3 demo-digital-archive-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 archives")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 archives: 46 rich archives and 54 plain archives; 0 on a server")
print("The generator reads 3 archives")

