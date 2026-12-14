"""Demo program for the Planetary Surface Operations Generator Database (planetary-surface-operations-generator-singularity-signature).
Run: python3 demo-planetary-surface-operations-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 operations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 operations: 46 rich operations and 54 plain operations; 0 on a server")
print("The generator reads 3 operations")

