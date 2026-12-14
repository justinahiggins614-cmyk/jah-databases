"""Demo program for the Computational Experiment Generator Database (computational-experiment-generator-singularity-signature).
Run: python3 demo-computational-experiment-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 computations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 computations: 46 rich computations and 54 plain computations; 0 on a server")
print("The generator reads 3 computations")

