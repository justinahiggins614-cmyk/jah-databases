"""Demo program for the Flashcard Generator Database (flashcard-generator-singularity-signature).
Run: python3 demo-flashcard-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 cards")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 cards: 46 rich cards and 54 plain cards; 0 on a server")
print("The generator reads 3 cards")

