"""Demo program for the API Documentation Generator Database (api-documentation-generator-singularity-signature).
Run: python3 demo-api-documentation-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 endpoints")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 endpoints: 46 rich endpoints and 54 plain endpoints; 0 on a server")
print("The generator reads 3 endpoints")

