"""Demo program for the Climate Adaptation Planner Generator Database (climate-adaptation-planner-generator-singularity-signature).
Run: python3 demo-climate-adaptation-planner-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 plans")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 plans: 46 rich plans and 54 plain plans; 0 on a server")
print("The generator reads 3 plans")

