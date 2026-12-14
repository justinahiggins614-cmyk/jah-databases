"""Demo program for the Dependency Map Generator Database (dependency-map-generator-signature).
Run: python3 demo-dependency-map-generator-signature.py
"""
units = [1104, 736, 368]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 maps")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 maps: 46 rich maps and 54 plain maps; 0 on a server")
print("The generator reads 3 maps")

