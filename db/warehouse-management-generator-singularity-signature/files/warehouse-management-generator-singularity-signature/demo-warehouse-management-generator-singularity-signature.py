"""Demo program for the Warehouse Management Generator Database (warehouse-management-generator-singularity-signature).
Run: python3 demo-warehouse-management-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 shelves")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 shelves: 46 rich shelves and 54 plain shelves; 0 on a server")
print("The generator reads 3 shelves")

