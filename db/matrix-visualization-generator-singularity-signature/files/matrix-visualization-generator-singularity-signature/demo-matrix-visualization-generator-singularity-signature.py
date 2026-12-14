"""Demo program for the Matrix Visualization Generator Database (matrix-visualization-generator-singularity-signature).
Run: python3 demo-matrix-visualization-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 matrices")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 matrices: 46 rich matrices and 54 plain matrices; 0 on a server")
print("The generator reads 3 matrices")

