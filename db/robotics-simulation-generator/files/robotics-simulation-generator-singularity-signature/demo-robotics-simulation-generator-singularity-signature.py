"""Demo program for the Robotics Simulation Generator Database (robotics-simulation-generator-singularity-signature).
Run: python3 demo-robotics-simulation-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 robots")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 robots: 46 rich robots and 54 plain robots; 0 on a server")
print("The generator reads 3 robots")

