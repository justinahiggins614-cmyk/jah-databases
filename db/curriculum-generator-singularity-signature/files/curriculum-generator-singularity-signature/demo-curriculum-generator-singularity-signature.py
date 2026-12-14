"""Demo program for the Curriculum Generator Database (curriculum-generator-singularity-signature).
Run: python3 demo-curriculum-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 subjects")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 subjects: 46 rich subjects and 54 plain subjects; 0 on a server")
print("The generator reads 3 subjects")

