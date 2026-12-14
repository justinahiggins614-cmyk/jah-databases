"""Demo program for the Molecular Modeling Generator Database (molecular-modeling-generator-singularity-signature).
Run: python3 demo-molecular-modeling-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 molecules")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 molecules: 46 rich molecules and 54 plain molecules; 0 on a server")
print("The generator reads 3 molecules")

