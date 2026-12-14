"""Demo program for the Digital Art Challenge Generator Database (digital-art-challenge-generator-singularity-signature).
Run: python3 demo-digital-art-challenge-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 artworks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 artworks: 46 rich artworks and 54 plain artworks; 0 on a server")
print("The generator reads 3 artworks")

