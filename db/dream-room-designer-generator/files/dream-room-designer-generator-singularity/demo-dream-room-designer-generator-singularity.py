"""Demo program for the Dream Room Designer Generator Database (dream-room-designer-generator-singularity).
Run: python3 demo-dream-room-designer-generator-singularity.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 rooms")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 rooms: 46 rich rooms and 54 plain rooms; 0 on a server")
print("The generator reads 3 rooms")

