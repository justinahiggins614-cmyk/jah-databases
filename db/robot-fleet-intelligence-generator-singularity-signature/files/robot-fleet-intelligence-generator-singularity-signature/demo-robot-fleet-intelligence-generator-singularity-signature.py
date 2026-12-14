"""Demo program for the Robot Fleet Intelligence Generator Database (robot-fleet-intelligence-generator-singularity-signature).
Run: python3 demo-robot-fleet-intelligence-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 fleets")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 fleets: 46 rich fleets and 54 plain fleets; 0 on a server")
print("The generator reads 3 fleets")

