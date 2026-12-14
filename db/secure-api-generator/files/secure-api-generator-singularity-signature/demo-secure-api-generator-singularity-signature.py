"""Demo program for the Secure API Generator Database (secure-api-generator-singularity-signature).
Run: python3 demo-secure-api-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 endpoints")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 endpoints: 46 rich endpoints and 54 plain endpoints; 0 on a server")
print("The generator reads 3 endpoints")

