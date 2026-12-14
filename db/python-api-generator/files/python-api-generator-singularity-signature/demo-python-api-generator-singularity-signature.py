"""Demo program for the Python API Generator Database (python-api-generator-singularity-signature).
Run: python3 demo-python-api-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 calls")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 calls: 46 rich calls and 54 plain calls; 0 on a server")
print("The generator reads 3 calls")

