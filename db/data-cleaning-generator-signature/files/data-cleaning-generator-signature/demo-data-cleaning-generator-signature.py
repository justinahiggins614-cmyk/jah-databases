"""Demo program for the Data Cleaning Generator Database (data-cleaning-generator-signature).
Run: python3 demo-data-cleaning-generator-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 rows")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 rows: 46 rich rows and 54 plain rows; 0 on a server")
print("The generator reads 3 rows")

