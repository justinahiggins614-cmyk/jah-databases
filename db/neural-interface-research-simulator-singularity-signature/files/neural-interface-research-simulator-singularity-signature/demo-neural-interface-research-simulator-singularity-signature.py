"""Demo program for the Neural Interface Research Simulator Database (neural-interface-research-simulator-singularity-signature).
Run: python3 demo-neural-interface-research-simulator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 signals")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 signals: 46 rich signals and 54 plain signals; 0 on a server")
print("The generator reads 3 signals")

