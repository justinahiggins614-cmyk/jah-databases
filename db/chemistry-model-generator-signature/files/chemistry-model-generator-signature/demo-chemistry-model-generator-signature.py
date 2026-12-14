"""Demo program for the Chemistry Model Generator Database (chemistry-model-generator-signature).
Run: python3 demo-chemistry-model-generator-signature.py
"""
units = [1401, 934, 467]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 models")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 models: 46 rich models and 54 plain models; 0 on a server")
print("The generator reads 3 models")

