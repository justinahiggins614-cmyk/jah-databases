"""Demo program for the Data Classification Generator Database (data-classification-generator-singularity-signature).
Run: python3 demo-data-classification-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 classes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 classes: 46 rich classes and 54 plain classes; 0 on a server")
print("The generator reads 3 classes")

