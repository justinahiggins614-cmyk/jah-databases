"""Demo program for the Fleet Management Generator Database (fleet-management-generator-singularity-signature).
Run: python3 demo-fleet-management-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 vehicles")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 vehicles: 46 rich vehicles and 54 plain vehicles; 0 on a server")
print("The generator reads 3 vehicles")

