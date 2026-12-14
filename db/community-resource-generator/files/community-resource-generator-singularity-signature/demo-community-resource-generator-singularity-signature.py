"""Demo program for the Community Resource Generator Database (community-resource-generator-singularity-signature).
Run: python3 demo-community-resource-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 resources")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 resources: 46 rich resources and 54 plain resources; 0 on a server")
print("The generator reads 3 resources")

