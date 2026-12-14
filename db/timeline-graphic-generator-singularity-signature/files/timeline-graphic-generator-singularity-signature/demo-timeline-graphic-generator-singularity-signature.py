"""Demo program for the Timeline Graphic Generator Database (timeline-graphic-generator-singularity-signature).
Run: python3 demo-timeline-graphic-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 spans")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 spans: 46 rich spans and 54 plain spans; 0 on a server")
print("The generator reads 3 spans")

