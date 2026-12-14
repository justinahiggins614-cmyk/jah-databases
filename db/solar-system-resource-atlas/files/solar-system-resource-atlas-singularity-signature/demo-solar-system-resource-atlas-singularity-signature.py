"""Demo program for the Solar System Resource Atlas Database (solar-system-resource-atlas-singularity-signature).
Run: python3 demo-solar-system-resource-atlas-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 resources")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 resources: 46 rich resources and 54 plain resources; 0 on a server")
print("The generator reads 3 resources")

