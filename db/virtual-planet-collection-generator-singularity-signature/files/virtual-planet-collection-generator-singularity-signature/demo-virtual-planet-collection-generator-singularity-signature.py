"""Demo program for the Virtual Planet Collection Generator Database (virtual-planet-collection-generator-singularity-signature).
Run: python3 demo-virtual-planet-collection-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 planets")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 planets: 46 rich planets and 54 plain planets; 0 on a server")
print("The generator reads 3 planets")

