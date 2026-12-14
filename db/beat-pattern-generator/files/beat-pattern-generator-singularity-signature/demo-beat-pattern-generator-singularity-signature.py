"""Demo program for the Beat Pattern Generator Database (beat-pattern-generator-singularity-signature).
Run: python3 demo-beat-pattern-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 patterns")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 patterns: 46 rich patterns and 54 plain patterns; 0 on a server")
print("The generator reads 3 patterns")

