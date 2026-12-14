"""Demo program for the Regression Test Generator Database (regression-test-generator-signature).
Run: python3 demo-regression-test-generator-signature.py
"""
units = [1077, 718, 359]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 regressions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 regressions: 46 rich regressions and 54 plain regressions; 0 on a server")
print("The generator reads 3 regressions")

