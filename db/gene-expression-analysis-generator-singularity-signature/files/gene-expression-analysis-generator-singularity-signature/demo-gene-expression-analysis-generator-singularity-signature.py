"""Demo program for the Gene Expression Analysis Generator Database (gene-expression-analysis-generator-singularity-signature).
Run: python3 demo-gene-expression-analysis-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 readings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 readings: 46 rich readings and 54 plain readings; 0 on a server")
print("The generator reads 3 readings")

