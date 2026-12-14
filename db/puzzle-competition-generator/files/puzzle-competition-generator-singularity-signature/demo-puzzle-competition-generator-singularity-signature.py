"""Demo program for the Puzzle Competition Generator Database (puzzle-competition-generator-singularity-signature).
Run: python3 demo-puzzle-competition-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 competitions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 competitions: 46 rich competitions and 54 plain competitions; 0 on a server")
print("The generator reads 3 competitions")

