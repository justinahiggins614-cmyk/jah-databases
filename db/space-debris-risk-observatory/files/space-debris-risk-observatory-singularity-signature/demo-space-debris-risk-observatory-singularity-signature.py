"""Demo program for the Space Debris Risk Observatory Database (space-debris-risk-observatory-singularity-signature).
Run: python3 demo-space-debris-risk-observatory-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 fragments")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 fragments: 46 rich fragments and 54 plain fragments; 0 on a server")
print("The generator reads 3 fragments")

