"""Demo program for the Distributed Computing Fabric Generator Database (distributed-computing-fabric-generator-singularity-signature).
Run: python3 demo-distributed-computing-fabric-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 fabrics")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 fabrics: 46 rich fabrics and 54 plain fabrics; 0 on a server")
print("The generator reads 3 fabrics")

