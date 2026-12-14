"""Demo program for the Distributed Resource Coordination Engine Database (distributed-resource-coordination-engine-singularity-signature).
Run: python3 demo-distributed-resource-coordination-engine-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 nodes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 nodes: 46 rich nodes and 54 plain nodes; 0 on a server")
print("The generator reads 3 nodes")

