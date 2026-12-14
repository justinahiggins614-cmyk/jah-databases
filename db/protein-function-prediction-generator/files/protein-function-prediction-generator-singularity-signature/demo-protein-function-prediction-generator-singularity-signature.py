"""Demo program for the Protein Function Prediction Generator Database (protein-function-prediction-generator-singularity-signature).
Run: python3 demo-protein-function-prediction-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 functions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 functions: 46 rich functions and 54 plain functions; 0 on a server")
print("The generator reads 3 functions")

