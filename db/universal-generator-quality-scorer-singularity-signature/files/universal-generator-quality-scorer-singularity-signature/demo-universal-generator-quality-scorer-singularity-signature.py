"""Demo program for the Universal Generator Quality Scorer Database (universal-generator-quality-scorer-singularity-signature).
Run: python3 demo-universal-generator-quality-scorer-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 scores")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 scores: 46 rich scores and 54 plain scores; 0 on a server")
print("The generator reads 3 scores")

