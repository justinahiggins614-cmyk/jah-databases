"""Demo program for the Planetary Monitoring Network Generator Database (planetary-monitoring-network-generator-singularity-signature).
Run: python3 demo-planetary-monitoring-network-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 networks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 networks: 46 rich networks and 54 plain networks; 0 on a server")
print("The generator reads 3 networks")

