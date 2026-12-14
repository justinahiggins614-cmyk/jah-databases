"""Demo program for the Neural Signal Analysis Generator Database (neural-signal-analysis-generator-singularity-signature).
Run: python3 demo-neural-signal-analysis-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 signals")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 signals: 46 rich signals and 54 plain signals; 0 on a server")
print("The generator reads 3 signals")

