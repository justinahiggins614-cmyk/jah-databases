"""Demo program for the Generator Compatibility Factory Database (generator-compatibility-factory-signature).
Run: python3 demo-generator-compatibility-factory-signature.py
"""
units = [1905, 1270, 635]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 factories")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 factories: 46 rich factories and 54 plain factories; 0 on a server")
print("The generator reads 3 factories")

