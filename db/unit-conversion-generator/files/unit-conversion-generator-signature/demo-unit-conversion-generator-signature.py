"""Demo program for the Unit Conversion Generator Database (unit-conversion-generator-signature).
Run: python3 demo-unit-conversion-generator-signature.py
"""
units = [1428, 952, 476]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 conversions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 conversions: 46 rich conversions and 54 plain conversions; 0 on a server")
print("The generator reads 3 conversions")

