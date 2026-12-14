"""Demo program for the Signature Canonicalization Generator Database (signature-canonicalization-generator-signature).
Run: python3 demo-signature-canonicalization-generator-signature.py
"""
units = [366, 244, 122]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 canonicals")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 canonicals: 46 rich canonicals and 54 plain canonicals; 0 on a server")
print("The generator reads 3 canonicals")

