"""Demo program for the Sticker Pack Generator Database (sticker-pack-generator-singularity-signature).
Run: python3 demo-sticker-pack-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 stickers")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 stickers: 46 rich stickers and 54 plain stickers; 0 on a server")
print("The generator reads 3 stickers")

