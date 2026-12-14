"""Demo program for the Data Dictionary Generator Database (data-dictionary-generator-singularity-signature).
Run: python3 demo-data-dictionary-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 fields")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 fields: 46 rich fields and 54 plain fields; 0 on a server")
print("The generator reads 3 fields")

