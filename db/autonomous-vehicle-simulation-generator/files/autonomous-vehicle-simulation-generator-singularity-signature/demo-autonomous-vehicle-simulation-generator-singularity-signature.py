"""Demo program for the Autonomous Vehicle Simulation Generator Database (autonomous-vehicle-simulation-generator-singularity-signature).
Run: python3 demo-autonomous-vehicle-simulation-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 vehicles")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 vehicles: 46 rich vehicles and 54 plain vehicles; 0 on a server")
print("The generator reads 3 vehicles")

