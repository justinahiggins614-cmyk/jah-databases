"""Demo program for the Icon Generator Database (icon-generator-singularity-signature).
Run: python3 demo-icon-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 glyphs")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 glyphs: 46 rich glyphs and 54 plain glyphs; 0 on a server")
print("The generator reads 3 glyphs")

