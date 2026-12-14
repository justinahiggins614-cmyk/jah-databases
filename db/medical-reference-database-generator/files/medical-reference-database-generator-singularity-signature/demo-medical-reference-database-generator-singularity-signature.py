"""Demo program for the Medical Reference Database Generator Database (medical-reference-database-generator-singularity-signature).
Run: python3 demo-medical-reference-database-generator-singularity-signature.py
"""
units = [1968, 1312, 656]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 entries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 entries: 46 rich entries and 54 plain entries; 0 on a server")
print("The generator reads 3 entries")

