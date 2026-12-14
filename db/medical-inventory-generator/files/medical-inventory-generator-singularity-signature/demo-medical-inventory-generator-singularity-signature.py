"""Demo program for the Medical Inventory Generator Database (medical-inventory-generator-singularity-signature).
Run: python3 demo-medical-inventory-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 items")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 items: 46 rich items and 54 plain items; 0 on a server")
print("The generator reads 3 items")

