"""Demo program for the Universal Digital Trust Generator Database (universal-digital-trust-generator-singularity-signature).
Run: python3 demo-universal-digital-trust-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 trusts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 trusts: 46 rich trusts and 54 plain trusts; 0 on a server")
print("The generator reads 3 trusts")

