"""Demo program for the Computational Tissue Modeling Generator Database (computational-tissue-modeling-generator-singularity-signature).
Run: python3 demo-computational-tissue-modeling-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 tissues")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 tissues: 46 rich tissues and 54 plain tissues; 0 on a server")
print("The generator reads 3 tissues")

