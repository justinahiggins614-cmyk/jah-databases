"""Demo program for the Forest Inventory Generator Database (forest-inventory-generator-singularity-signature).
Run: python3 demo-forest-inventory-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 stands")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 stands: 46 rich stands and 54 plain stands; 0 on a server")
print("The generator reads 3 stands")

