"""Demo program for the Screen Reader Compatibility Generator Database (screen-reader-compatibility-generator-singularity-signature).
Run: python3 demo-screen-reader-compatibility-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 checks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 checks: 46 rich checks and 54 plain checks; 0 on a server")
print("The generator reads 3 checks")

