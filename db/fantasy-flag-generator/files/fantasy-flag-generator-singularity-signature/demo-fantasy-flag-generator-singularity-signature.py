"""Demo program for the Fantasy Flag Generator Database (fantasy-flag-generator-singularity-signature).
Run: python3 demo-fantasy-flag-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 flags")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 flags: 46 rich flags and 54 plain flags; 0 on a server")
print("The generator reads 3 flags")

