"""Demo program for the Data Validation Generator Database (data-validation-generator-signature).
Run: python3 demo-data-validation-generator-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 rules")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 rules: 46 rich rules and 54 plain rules; 0 on a server")
print("The generator reads 3 rules")

