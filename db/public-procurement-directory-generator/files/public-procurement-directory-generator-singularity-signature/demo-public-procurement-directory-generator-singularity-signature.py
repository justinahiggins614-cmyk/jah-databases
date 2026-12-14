"""Demo program for the Public Procurement Directory Generator Database (public-procurement-directory-generator-singularity-signature).
Run: python3 demo-public-procurement-directory-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 contracts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 contracts: 46 rich contracts and 54 plain contracts; 0 on a server")
print("The generator reads 3 contracts")

