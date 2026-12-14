"""Demo program for the Dependency Risk Analyzer Database (dependency-risk-analyzer-singularity-signature).
Run: python3 demo-dependency-risk-analyzer-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 risks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 risks: 46 rich risks and 54 plain risks; 0 on a server")
print("The generator reads 3 risks")

