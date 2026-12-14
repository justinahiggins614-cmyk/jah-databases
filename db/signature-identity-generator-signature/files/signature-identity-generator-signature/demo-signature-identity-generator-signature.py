"""Demo program for the Signature Identity Generator Database (signature-identity-generator-signature).
Run: python3 demo-signature-identity-generator-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 identities")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 identities: 46 rich identities and 54 plain identities; 0 on a server")
print("The generator reads 3 identities")

