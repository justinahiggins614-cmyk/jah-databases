"""Demo program for the Economic Network Simulator Generator Database (economic-network-simulator-generator-singularity-signature).
Run: python3 demo-economic-network-simulator-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 networks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 networks: 46 rich networks and 54 plain networks; 0 on a server")
print("The generator reads 3 networks")

