"""Demo program for the Custom World Atlas Generator Database (custom-world-atlas-generator-singularity-signature).
Run: python3 demo-custom-world-atlas-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 atlases")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 atlases: 46 rich atlases and 54 plain atlases; 0 on a server")
print("The generator reads 3 atlases")

