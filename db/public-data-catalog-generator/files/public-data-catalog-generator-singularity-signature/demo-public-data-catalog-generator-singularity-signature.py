"""Demo program for the Public Data Catalog Generator Database (public-data-catalog-generator-singularity-signature).
Run: python3 demo-public-data-catalog-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 catalogs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 catalogs: 46 rich catalogs and 54 plain catalogs; 0 on a server")
print("The generator reads 3 catalogs")

