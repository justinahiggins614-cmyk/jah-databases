"""Demo program for the Universal Generator Scheduler Database (universal-generator-scheduler-singularity-signature).
Run: python3 demo-universal-generator-scheduler-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 slots")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 slots: 46 rich slots and 54 plain slots; 0 on a server")
print("The generator reads 3 slots")

