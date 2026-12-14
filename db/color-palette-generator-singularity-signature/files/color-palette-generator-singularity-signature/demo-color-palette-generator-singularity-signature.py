"""Demo program for the Color Palette Generator Database (color-palette-generator-singularity-signature).
Run: python3 demo-color-palette-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 palettes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 palettes: 46 rich palettes and 54 plain palettes; 0 on a server")
print("The generator reads 3 palettes")

