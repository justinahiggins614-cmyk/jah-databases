"""Demo program for the Sensor Network Generator Database (sensor-network-generator-singularity-signature).
Run: python3 demo-sensor-network-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 networks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 networks: 46 rich networks and 54 plain networks; 0 on a server")
print("The generator reads 3 networks")

