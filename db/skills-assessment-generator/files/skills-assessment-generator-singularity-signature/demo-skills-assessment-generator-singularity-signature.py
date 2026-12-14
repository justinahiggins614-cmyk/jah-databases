"""Demo program for the Skills Assessment Generator Database (skills-assessment-generator-singularity-signature).
Run: python3 demo-skills-assessment-generator-singularity-signature.py
"""
units = [1932, 1288, 644]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 tasks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 tasks: 46 rich tasks and 54 plain tasks; 0 on a server")
print("The generator reads 3 tasks")

