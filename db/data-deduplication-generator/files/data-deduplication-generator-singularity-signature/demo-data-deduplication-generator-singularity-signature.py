"""Demo program for the Data Deduplication Generator Database (data-deduplication-generator-singularity-signature).
Run: python3 demo-data-deduplication-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 duplicates")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 duplicates: 46 rich duplicates and 54 plain duplicates; 0 on a server")
print("The generator reads 3 duplicates")

