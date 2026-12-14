"""Demo program for the Generator Duplicate Detector Database (generator-duplicate-detector-singularity-signature).
Run: python3 demo-generator-duplicate-detector-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 matches")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 matches: 46 rich matches and 54 plain matches; 0 on a server")
print("The generator reads 3 matches")

