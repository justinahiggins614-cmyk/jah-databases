"""Demo program for the Reality-to-Digital Reconstruction Generator Database (reality-to-digital-reconstruction-generator-singularity-signature).
Run: python3 demo-reality-to-digital-reconstruction-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 reconstructions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 reconstructions: 46 rich reconstructions and 54 plain reconstructions; 0 on a server")
print("The generator reads 3 reconstructions")

