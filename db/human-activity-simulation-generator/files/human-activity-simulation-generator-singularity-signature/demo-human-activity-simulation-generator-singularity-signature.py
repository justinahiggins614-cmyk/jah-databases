"""Demo program for the Human Activity Simulation Generator Database (human-activity-simulation-generator-singularity-signature).
Run: python3 demo-human-activity-simulation-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 activities")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 activities: 46 rich activities and 54 plain activities; 0 on a server")
print("The generator reads 3 activities")

