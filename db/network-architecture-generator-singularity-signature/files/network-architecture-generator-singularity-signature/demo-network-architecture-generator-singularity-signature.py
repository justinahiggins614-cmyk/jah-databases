"""Demo program for the Network Architecture Generator Database (network-architecture-generator-singularity-signature).
Run: python3 demo-network-architecture-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 topologies")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 topologies: 46 rich topologies and 54 plain topologies; 0 on a server")
print("The generator reads 3 topologies")

