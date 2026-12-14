"""Demo program for the Spelling Bee Generator Database (spelling-bee-generator-singularity-signature).
Run: python3 demo-spelling-bee-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 words")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 words: 46 rich words and 54 plain words; 0 on a server")
print("The generator reads 3 words")

