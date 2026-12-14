"""Demo program for the Fine-Tuning Dataset Generator Database (fine-tuning-dataset-generator-singularity-signature).
Run: python3 demo-fine-tuning-dataset-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 examples")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 examples: 46 rich examples and 54 plain examples; 0 on a server")
print("The generator reads 3 examples")

