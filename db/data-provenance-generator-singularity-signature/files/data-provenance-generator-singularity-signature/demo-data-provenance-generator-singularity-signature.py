"""Demo program for the Data Provenance Generator Database (data-provenance-generator-singularity-signature).
Run: python3 demo-data-provenance-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 provenances")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 provenances: 46 rich provenances and 54 plain provenances; 0 on a server")
print("The generator reads 3 provenances")

