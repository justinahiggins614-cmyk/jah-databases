"""Demo program for the Research Reproducibility Generator Database (research-reproducibility-generator-singularity-signature).
Run: python3 demo-research-reproducibility-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 studies")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 studies: 46 rich studies and 54 plain studies; 0 on a server")
print("The generator reads 3 studies")

