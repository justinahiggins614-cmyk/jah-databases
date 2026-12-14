"""Demo program for the Children's Word Puzzle Generator Database (children-s-word-puzzle-generator-singularity-signature).
Run: python3 demo-children-s-word-puzzle-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 puzzles")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 puzzles: 46 rich puzzles and 54 plain puzzles; 0 on a server")
print("The generator reads 3 puzzles")

