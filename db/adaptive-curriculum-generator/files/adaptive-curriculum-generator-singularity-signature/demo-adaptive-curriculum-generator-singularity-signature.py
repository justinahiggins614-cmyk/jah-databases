"""Demo program for the Adaptive Curriculum Generator Database (adaptive-curriculum-generator-singularity-signature).
Run: python3 demo-adaptive-curriculum-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 curricula")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 curricula: 46 rich curricula and 54 plain curricula; 0 on a server")
print("The generator reads 3 curricula")

