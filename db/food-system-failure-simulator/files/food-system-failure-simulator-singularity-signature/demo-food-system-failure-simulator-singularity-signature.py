"""Demo program for the Food System Failure Simulator Database (food-system-failure-simulator-singularity-signature).
Run: python3 demo-food-system-failure-simulator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 failures")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 failures: 46 rich failures and 54 plain failures; 0 on a server")
print("The generator reads 3 failures")

