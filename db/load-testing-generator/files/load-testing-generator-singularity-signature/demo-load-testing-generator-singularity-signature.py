"""Demo program for the Load Testing Generator Database (load-testing-generator-singularity-signature).
Run: python3 demo-load-testing-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 loads")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 loads: 46 rich loads and 54 plain loads; 0 on a server")
print("The generator reads 3 loads")

