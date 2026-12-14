"""Demo program for the Universal Technology Catalog Generator Database (universal-technology-catalog-generator-singularity-signature).
Run: python3 demo-universal-technology-catalog-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 catalogs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 catalogs: 46 rich catalogs and 54 plain catalogs; 0 on a server")
print("The generator reads 3 catalogs")

