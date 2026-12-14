"""Demo program for the Product Recommendation Generator Database (product-recommendation-generator-singularity-signature).
Run: python3 demo-product-recommendation-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 picks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 picks: 46 rich picks and 54 plain picks; 0 on a server")
print("The generator reads 3 picks")

