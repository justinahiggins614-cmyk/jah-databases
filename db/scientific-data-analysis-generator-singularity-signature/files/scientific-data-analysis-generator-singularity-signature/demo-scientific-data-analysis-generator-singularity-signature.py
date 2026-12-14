"""Demo program for the Scientific Data Analysis Generator Database (scientific-data-analysis-generator-singularity-signature).
Run: python3 demo-scientific-data-analysis-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 analyses")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 analyses: 46 rich analyses and 54 plain analyses; 0 on a server")
print("The generator reads 3 analyses")

