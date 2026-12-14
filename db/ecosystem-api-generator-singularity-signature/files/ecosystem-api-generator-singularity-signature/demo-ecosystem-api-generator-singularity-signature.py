"""Demo program for the Ecosystem API Generator Database (ecosystem-api-generator-singularity-signature).
Run: python3 demo-ecosystem-api-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 endpoints")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 endpoints: 46 rich endpoints and 54 plain endpoints; 0 on a server")
print("The generator reads 3 endpoints")

