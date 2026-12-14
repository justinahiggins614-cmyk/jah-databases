"""Demo program for the Protein Structure Research Generator Database (protein-structure-research-generator-singularity-signature).
Run: python3 demo-protein-structure-research-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 folds")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 folds: 46 rich folds and 54 plain folds; 0 on a server")
print("The generator reads 3 folds")

