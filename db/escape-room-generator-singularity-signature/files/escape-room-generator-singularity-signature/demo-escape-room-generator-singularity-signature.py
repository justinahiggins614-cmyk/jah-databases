"""Demo program for the Escape Room Generator Database (escape-room-generator-singularity-signature).
Run: python3 demo-escape-room-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 rooms")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 rooms: 46 rich rooms and 54 plain rooms; 0 on a server")
print("The generator reads 3 rooms")

