"""Demo program for the Vision-to-Action System Generator Database (vision-to-action-system-generator-singularity-signature).
Run: python3 demo-vision-to-action-system-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 actions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 actions: 46 rich actions and 54 plain actions; 0 on a server")
print("The generator reads 3 actions")

