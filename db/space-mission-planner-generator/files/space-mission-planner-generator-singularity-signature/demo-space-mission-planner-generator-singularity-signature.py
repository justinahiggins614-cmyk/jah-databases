"""Demo program for the Space Mission Planner Generator Database (space-mission-planner-generator-singularity-signature).
Run: python3 demo-space-mission-planner-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 missions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 missions: 46 rich missions and 54 plain missions; 0 on a server")
print("The generator reads 3 missions")

