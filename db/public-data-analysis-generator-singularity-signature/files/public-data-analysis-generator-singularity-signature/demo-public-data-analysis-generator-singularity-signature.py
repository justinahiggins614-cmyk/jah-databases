"""Demo program for the Public Data Analysis Generator Database (public-data-analysis-generator-singularity-signature).
Run: python3 demo-public-data-analysis-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 datasets")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 datasets: 46 rich datasets and 54 plain datasets; 0 on a server")
print("The generator reads 3 datasets")

