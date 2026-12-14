"""Demo program for the Unit Test Generator Database (unit-test-generator-signature).
Run: python3 demo-unit-test-generator-signature.py
"""
units = [1059, 706, 353]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 tests")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 tests: 46 rich tests and 54 plain tests; 0 on a server")
print("The generator reads 3 tests")

