"""Demo program for the Inventory System Generator Database (inventory-system-generator-signature).
Run: python3 demo-inventory-system-generator-signature.py
"""
units = [1284, 856, 428]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 inventories")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 inventories: 46 rich inventories and 54 plain inventories; 0 on a server")
print("The generator reads 3 inventories")

