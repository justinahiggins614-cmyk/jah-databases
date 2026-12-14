"""Demo program for the Scheduling System Generator Database (scheduling-system-generator-singularity-signature).
Run: python3 demo-scheduling-system-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 schedules")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 schedules: 46 rich schedules and 54 plain schedules; 0 on a server")
print("The generator reads 3 schedules")

