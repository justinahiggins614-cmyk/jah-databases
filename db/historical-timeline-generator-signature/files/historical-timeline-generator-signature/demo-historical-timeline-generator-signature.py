"""Demo program for the Historical Timeline Generator Database (historical-timeline-generator-signature).
Run: python3 demo-historical-timeline-generator-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 events")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 events: 46 rich events and 54 plain events; 0 on a server")
print("The generator reads 3 events")

