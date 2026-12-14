"""Demo program for the Generator Failure Recovery System Database (generator-failure-recovery-system-singularity-signature).
Run: python3 demo-generator-failure-recovery-system-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 recoveries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 recoveries: 46 rich recoveries and 54 plain recoveries; 0 on a server")
print("The generator reads 3 recoveries")

