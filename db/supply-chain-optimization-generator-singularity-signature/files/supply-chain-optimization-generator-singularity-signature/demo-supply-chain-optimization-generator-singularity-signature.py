"""Demo program for the Supply Chain Optimization Generator Database (supply-chain-optimization-generator-singularity-signature).
Run: python3 demo-supply-chain-optimization-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 shipments")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 shipments: 46 rich shipments and 54 plain shipments; 0 on a server")
print("The generator reads 3 shipments")

