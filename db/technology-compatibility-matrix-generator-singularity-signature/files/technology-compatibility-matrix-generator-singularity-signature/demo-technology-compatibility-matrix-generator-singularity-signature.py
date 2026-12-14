"""Demo program for the Technology Compatibility Matrix Generator Database (technology-compatibility-matrix-generator-singularity-signature).
Run: python3 demo-technology-compatibility-matrix-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 cells")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 cells: 46 rich cells and 54 plain cells; 0 on a server")
print("The generator reads 3 cells")

