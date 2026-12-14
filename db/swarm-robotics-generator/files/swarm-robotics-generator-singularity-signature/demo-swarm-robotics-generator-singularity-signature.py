"""Demo program for the Swarm Robotics Generator Database (swarm-robotics-generator-singularity-signature).
Run: python3 demo-swarm-robotics-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 swarms")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 swarms: 46 rich swarms and 54 plain swarms; 0 on a server")
print("The generator reads 3 swarms")

