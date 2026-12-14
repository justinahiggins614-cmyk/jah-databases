"""Demo program for the Interactive Map Generator Database (interactive-map-generator-singularity-signature).
Run: python3 demo-interactive-map-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 maps")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 maps: 46 rich maps and 54 plain maps; 0 on a server")
print("The generator reads 3 maps")

