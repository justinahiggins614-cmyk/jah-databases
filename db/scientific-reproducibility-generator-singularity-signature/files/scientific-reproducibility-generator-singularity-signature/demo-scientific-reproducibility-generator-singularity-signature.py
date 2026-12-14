"""Demo program for the Scientific Reproducibility Generator Database (scientific-reproducibility-generator-singularity-signature).
Run: python3 demo-scientific-reproducibility-generator-singularity-signature.py
"""
units = [681, 454, 227]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 reproductions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 reproductions: 46 rich reproductions and 54 plain reproductions; 0 on a server")
print("The generator reads 3 reproductions")

