"""Demo program for the Crystal Structure Prediction Generator Database (crystal-structure-prediction-generator-singularity-signature).
Run: python3 demo-crystal-structure-prediction-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 structures")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 structures: 46 rich structures and 54 plain structures; 0 on a server")
print("The generator reads 3 structures")

