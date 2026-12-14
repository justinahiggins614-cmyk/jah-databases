"""Demo program for the Data Enrichment Generator Database (data-enrichment-generator-signature).
Run: python3 demo-data-enrichment-generator-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 attributes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 attributes: 46 rich attributes and 54 plain attributes; 0 on a server")
print("The generator reads 3 attributes")

