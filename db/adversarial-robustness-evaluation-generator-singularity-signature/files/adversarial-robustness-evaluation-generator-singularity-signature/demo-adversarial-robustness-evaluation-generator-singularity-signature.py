"""Demo program for the Adversarial Robustness Evaluation Generator Database (adversarial-robustness-evaluation-generator-singularity-signature).
Run: python3 demo-adversarial-robustness-evaluation-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 cases")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 cases: 46 rich cases and 54 plain cases; 0 on a server")
print("The generator reads 3 cases")

