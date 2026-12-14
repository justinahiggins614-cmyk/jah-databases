"""Demo program for the Superconducting Grid Model Generator Database (superconducting-grid-model-generator-singularity-signature).
Run: python3 demo-superconducting-grid-model-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 grids")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 grids: 46 rich grids and 54 plain grids; 0 on a server")
print("The generator reads 3 grids")

