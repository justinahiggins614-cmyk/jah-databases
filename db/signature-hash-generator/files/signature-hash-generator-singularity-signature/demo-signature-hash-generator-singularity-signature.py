"""Demo program for the Signature Hash Generator Database (signature-hash-generator-singularity-signature).
Run: python3 demo-signature-hash-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 hashes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 hashes: 46 rich hashes and 54 plain hashes; 0 on a server")
print("The generator reads 3 hashes")

