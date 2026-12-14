"""Demo program for the Regression Test Generator Database (regression-test-generator-singularity-signature).
Run: python3 demo-regression-test-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 runs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 runs: 46 rich runs and 54 plain runs; 0 on a server")
print("The generator reads 3 runs")

