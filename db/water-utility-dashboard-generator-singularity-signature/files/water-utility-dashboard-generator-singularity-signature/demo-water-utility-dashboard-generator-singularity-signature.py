"""Demo program for the Water Utility Dashboard Generator Database (water-utility-dashboard-generator-singularity-signature).
Run: python3 demo-water-utility-dashboard-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 flows")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 flows: 46 rich flows and 54 plain flows; 0 on a server")
print("The generator reads 3 flows")

