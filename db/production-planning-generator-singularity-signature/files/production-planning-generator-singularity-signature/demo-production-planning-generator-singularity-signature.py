"""Demo program for the Production Planning Generator Database (production-planning-generator-singularity-signature).
Run: python3 demo-production-planning-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 orders")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 orders: 46 rich orders and 54 plain orders; 0 on a server")
print("The generator reads 3 orders")

