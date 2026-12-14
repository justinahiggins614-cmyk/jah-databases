"""Demo program for the Cad Model Generator Database (cad-model-generator-singularity-signature).
Run: python3 demo-cad-model-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 sketches")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 sketches: 46 rich sketches and 54 plain sketches; 0 on a server")
print("The generator reads 3 sketches")

