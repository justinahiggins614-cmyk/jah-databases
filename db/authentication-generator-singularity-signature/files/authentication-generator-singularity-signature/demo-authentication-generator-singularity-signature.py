"""Demo program for the Authentication Generator Database (authentication-generator-singularity-signature).
Run: python3 demo-authentication-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 credentials")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 credentials: 46 rich credentials and 54 plain credentials; 0 on a server")
print("The generator reads 3 credentials")

