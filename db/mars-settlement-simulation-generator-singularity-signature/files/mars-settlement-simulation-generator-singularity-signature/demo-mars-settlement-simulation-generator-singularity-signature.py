"""Demo program for the Mars Settlement Simulation Generator Database (mars-settlement-simulation-generator-singularity-signature).
Run: python3 demo-mars-settlement-simulation-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 settlements")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 settlements: 46 rich settlements and 54 plain settlements; 0 on a server")
print("The generator reads 3 settlements")

