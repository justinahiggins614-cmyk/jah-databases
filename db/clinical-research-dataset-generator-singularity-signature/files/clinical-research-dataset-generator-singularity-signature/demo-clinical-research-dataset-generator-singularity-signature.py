"""Demo program for the Clinical Research Dataset Generator Database (clinical-research-dataset-generator-singularity-signature).
Run: python3 demo-clinical-research-dataset-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 datasets")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 datasets: 46 rich datasets and 54 plain datasets; 0 on a server")
print("The generator reads 3 datasets")

