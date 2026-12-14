"""Demo program for the Nanomaterial Modeling Generator Database (nanomaterial-modeling-generator-singularity-signature).
Run: python3 demo-nanomaterial-modeling-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 nanomaterials")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 nanomaterials: 46 rich nanomaterials and 54 plain nanomaterials; 0 on a server")
print("The generator reads 3 nanomaterials")

