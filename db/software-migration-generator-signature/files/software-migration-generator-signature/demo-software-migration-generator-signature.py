"""Demo program for the Software Migration Generator Database (software-migration-generator-signature).
Run: python3 demo-software-migration-generator-signature.py
"""
units = [1140, 760, 380]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 migrations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 migrations: 46 rich migrations and 54 plain migrations; 0 on a server")
print("The generator reads 3 migrations")

