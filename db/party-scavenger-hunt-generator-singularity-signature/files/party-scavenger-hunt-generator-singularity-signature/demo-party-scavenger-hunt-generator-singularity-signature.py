"""Demo program for the Party Scavenger Hunt Generator Database (party-scavenger-hunt-generator-singularity-signature).
Run: python3 demo-party-scavenger-hunt-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 clues")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 clues: 46 rich clues and 54 plain clues; 0 on a server")
print("The generator reads 3 clues")

