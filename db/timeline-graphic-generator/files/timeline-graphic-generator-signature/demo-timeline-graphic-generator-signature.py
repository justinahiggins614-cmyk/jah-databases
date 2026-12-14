"""Demo program for the Timeline Graphic Generator Database (timeline-graphic-generator-signature).
Run: python3 demo-timeline-graphic-generator-signature.py
"""
units = [1752, 1168, 584]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 timelines")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 timelines: 46 rich timelines and 54 plain timelines; 0 on a server")
print("The generator reads 3 timelines")

