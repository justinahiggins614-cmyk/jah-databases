"""Demo program for the Robotic Factory Generator Database (robotic-factory-generator-singularity-signature).
Run: python3 demo-robotic-factory-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The factory reads 3 cells")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 cells: 46 rich cells and 54 plain cells; 0 on a server")
print("The factory reads 3 cells")

