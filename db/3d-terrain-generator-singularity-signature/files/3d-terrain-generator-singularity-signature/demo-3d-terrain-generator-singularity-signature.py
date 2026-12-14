"""Demo program for the 3D Terrain Generator Database (3d-terrain-generator-singularity-signature).
Run: python3 demo-3d-terrain-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 terrains")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 terrains: 46 rich terrains and 54 plain terrains; 0 on a server")
print("The generator reads 3 terrains")

