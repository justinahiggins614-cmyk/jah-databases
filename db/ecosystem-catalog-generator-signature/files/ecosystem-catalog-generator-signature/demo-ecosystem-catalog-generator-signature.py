"""Demo program for the Ecosystem Catalog Generator Database (ecosystem-catalog-generator-signature).
Run: python3 demo-ecosystem-catalog-generator-signature.py
"""
units = [1941, 1294, 647]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 catalogs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 catalogs: 46 rich catalogs and 54 plain catalogs; 0 on a server")
print("The generator reads 3 catalogs")

