"""Demo program for the Digital Evidence Timeline Generator Database (digital-evidence-timeline-generator-singularity-signature).
Run: python3 demo-digital-evidence-timeline-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 timelines")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 timelines: 46 rich timelines and 54 plain timelines; 0 on a server")
print("The generator reads 3 timelines")

