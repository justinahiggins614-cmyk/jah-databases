"""Demo program for the Aviation Checklist Generator Database (aviation-checklist-generator-singularity-signature).
Run: python3 demo-aviation-checklist-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 checklists")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 checklists: 46 rich checklists and 54 plain checklists; 0 on a server")
print("The generator reads 3 checklists")

