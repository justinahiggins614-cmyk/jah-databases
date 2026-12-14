"""Demo program for the Document Version History Generator Database (document-version-history-generator-singularity-signature).
Run: python3 demo-document-version-history-generator-singularity-signature.py
"""
units = [2283, 1522, 761]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 versions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 versions: 46 rich versions and 54 plain versions; 0 on a server")
print("The generator reads 3 versions")

