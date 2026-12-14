"""Demo program for the Drawing Contest Generator Database (drawing-contest-generator-singularity-signature).
Run: python3 demo-drawing-contest-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 contests")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 contests: 46 rich contests and 54 plain contests; 0 on a server")
print("The generator reads 3 contests")

