"""Demo program for the Supply Chain Mapping Generator Database (supply-chain-mapping-generator-singularity-signature).
Run: python3 demo-supply-chain-mapping-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 nodes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 nodes: 46 rich nodes and 54 plain nodes; 0 on a server")
print("The generator reads 3 nodes")

