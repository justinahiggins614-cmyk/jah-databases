"""Demo program for the Transportation Safety Analysis Generator Database (transportation-safety-analysis-generator-singularity-signature).
Run: python3 demo-transportation-safety-analysis-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 hazards")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 hazards: 46 rich hazards and 54 plain hazards; 0 on a server")
print("The generator reads 3 hazards")

