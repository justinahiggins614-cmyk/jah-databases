"""Demo program for the Student Progress Generator Database (student-progress-generator-singularity-signature).
Run: python3 demo-student-progress-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 milestones")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 milestones: 46 rich milestones and 54 plain milestones; 0 on a server")
print("The generator reads 3 milestones")

