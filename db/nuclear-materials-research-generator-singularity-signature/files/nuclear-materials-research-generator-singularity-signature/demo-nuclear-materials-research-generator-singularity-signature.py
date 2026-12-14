"""Demo program for the Nuclear Materials Research Generator Database (nuclear-materials-research-generator-singularity-signature).
Run: python3 demo-nuclear-materials-research-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 materials")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 materials: 46 rich materials and 54 plain materials; 0 on a server")
print("The generator reads 3 materials")

