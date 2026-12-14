"""Demo program for the Digital Operating Environment Generator Database (digital-operating-environment-generator-signature).
Run: python3 demo-digital-operating-environment-generator-signature.py
"""
units = [402, 268, 134]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 environments")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 environments: 46 rich environments and 54 plain environments; 0 on a server")
print("The generator reads 3 environments")

