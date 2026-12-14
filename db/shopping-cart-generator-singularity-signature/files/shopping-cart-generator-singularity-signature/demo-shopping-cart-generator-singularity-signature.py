"""Demo program for the Shopping Cart Generator Database (shopping-cart-generator-singularity-signature).
Run: python3 demo-shopping-cart-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 baskets")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 baskets: 46 rich baskets and 54 plain baskets; 0 on a server")
print("The generator reads 3 baskets")

