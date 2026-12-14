"""Demo program for the Product Catalog Generator Database (product-catalog-generator-singularity-signature).
Run: python3 demo-product-catalog-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 listings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 listings: 46 rich listings and 54 plain listings; 0 on a server")
print("The generator reads 3 listings")

