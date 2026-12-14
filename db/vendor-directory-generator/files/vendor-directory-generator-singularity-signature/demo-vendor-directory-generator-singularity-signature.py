"""Demo program for the Vendor Directory Generator Database (vendor-directory-generator-singularity-signature).
Run: python3 demo-vendor-directory-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 vendors")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 vendors: 46 rich vendors and 54 plain vendors; 0 on a server")
print("The generator reads 3 vendors")

