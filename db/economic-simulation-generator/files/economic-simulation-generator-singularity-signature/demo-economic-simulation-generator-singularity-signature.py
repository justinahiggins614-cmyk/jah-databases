"""Demo program for the Economic Simulation Generator Database (economic-simulation-generator-singularity-signature).
Run: python3 demo-economic-simulation-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 markets")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 markets: 46 rich markets and 54 plain markets; 0 on a server")
print("The generator reads 3 markets")

