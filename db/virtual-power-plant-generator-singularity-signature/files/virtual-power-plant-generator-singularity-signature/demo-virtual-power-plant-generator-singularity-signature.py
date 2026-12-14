"""Demo program for the Virtual Power Plant Generator Database (virtual-power-plant-generator-singularity-signature).
Run: python3 demo-virtual-power-plant-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 plants")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 plants: 46 rich plants and 54 plain plants; 0 on a server")
print("The generator reads 3 plants")

