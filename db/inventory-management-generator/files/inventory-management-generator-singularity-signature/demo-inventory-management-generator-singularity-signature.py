"""Demo program for the Inventory Management Generator Database (inventory-management-generator-singularity-signature).
Run: python3 demo-inventory-management-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 inventories")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 inventories: 46 rich inventories and 54 plain inventories; 0 on a server")
print("The generator reads 3 inventories")

