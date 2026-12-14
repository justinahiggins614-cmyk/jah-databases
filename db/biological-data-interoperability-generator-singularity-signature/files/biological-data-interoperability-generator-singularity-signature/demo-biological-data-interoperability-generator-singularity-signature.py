"""Demo program for the Biological Data Interoperability Generator Database (biological-data-interoperability-generator-singularity-signature).
Run: python3 demo-biological-data-interoperability-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 records")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 records: 46 rich records and 54 plain records; 0 on a server")
print("The generator reads 3 records")

