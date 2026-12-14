"""Demo program for the Materials Discovery Dataset Generator Database (materials-discovery-dataset-generator-singularity-signature).
Run: python3 demo-materials-discovery-dataset-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 materials")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 materials: 46 rich materials and 54 plain materials; 0 on a server")
print("The generator reads 3 materials")

