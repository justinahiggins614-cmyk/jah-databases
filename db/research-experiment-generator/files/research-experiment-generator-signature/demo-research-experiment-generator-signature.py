"""Demo program for the Research Experiment Generator Database (research-experiment-generator-signature).
Run: python3 demo-research-experiment-generator-signature.py
"""
units = [1491, 994, 497]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 experiments")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 experiments: 46 rich experiments and 54 plain experiments; 0 on a server")
print("The generator reads 3 experiments")

