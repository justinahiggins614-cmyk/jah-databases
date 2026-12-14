"""Demo program for the Chemistry Model Generator Database (chemistry-model-generator-singularity-signature).
Run: python3 demo-chemistry-model-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 compounds")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 compounds: 46 rich compounds and 54 plain compounds; 0 on a server")
print("The generator reads 3 compounds")

