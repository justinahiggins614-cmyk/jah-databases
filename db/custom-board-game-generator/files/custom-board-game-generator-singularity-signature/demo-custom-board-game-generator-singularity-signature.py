"""Demo program for the Custom Board Game Generator Database (custom-board-game-generator-singularity-signature).
Run: python3 demo-custom-board-game-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 boards")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 boards: 46 rich boards and 54 plain boards; 0 on a server")
print("The generator reads 3 boards")

