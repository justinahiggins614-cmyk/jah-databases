"""Demo program for the Robotic Workforce Coordinator Database (robotic-workforce-coordinator-singularity-signature).
Run: python3 demo-robotic-workforce-coordinator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 workers")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 workers: 46 rich workers and 54 plain workers; 0 on a server")
print("The generator reads 3 workers")

