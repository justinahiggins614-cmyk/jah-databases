"""Demo program for the Predictive Analysis Generator Database (predictive-analysis-generator-singularity-signature).
Run: python3 demo-predictive-analysis-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 analyses")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 analyses: 46 rich analyses and 54 plain analyses; 0 on a server")
print("The generator reads 3 analyses")

