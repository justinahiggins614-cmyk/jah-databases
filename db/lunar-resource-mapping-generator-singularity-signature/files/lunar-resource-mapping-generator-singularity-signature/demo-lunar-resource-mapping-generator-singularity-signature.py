"""Demo program for the Lunar Resource Mapping Generator Database (lunar-resource-mapping-generator-singularity-signature).
Run: python3 demo-lunar-resource-mapping-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 mappings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 mappings: 46 rich mappings and 54 plain mappings; 0 on a server")
print("The generator reads 3 mappings")

