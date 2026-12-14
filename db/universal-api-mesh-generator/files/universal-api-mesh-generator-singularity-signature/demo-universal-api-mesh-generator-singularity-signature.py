"""Demo program for the Universal API Mesh Generator Database (universal-api-mesh-generator-singularity-signature).
Run: python3 demo-universal-api-mesh-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 meshes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 meshes: 46 rich meshes and 54 plain meshes; 0 on a server")
print("The generator reads 3 meshes")

