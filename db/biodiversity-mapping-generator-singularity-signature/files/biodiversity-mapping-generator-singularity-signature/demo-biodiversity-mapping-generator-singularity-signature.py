"""Demo program for the Biodiversity Mapping Generator Database (biodiversity-mapping-generator-singularity-signature).
Run: python3 demo-biodiversity-mapping-generator-singularity-signature.py
"""
units = [348, 232, 116]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 plots")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 plots: 46 rich plots and 54 plain plots; 0 on a server")
print("The generator reads 3 plots")

