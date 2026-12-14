"""Demo program for the Logo Play Generator Database (logo-play-generator-singularity-signature).
Run: python3 demo-logo-play-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 logos")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 logos: 46 rich logos and 54 plain logos; 0 on a server")
print("The generator reads 3 logos")

