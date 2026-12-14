"""Demo program for the Soil Analysis Database Generator Database (soil-analysis-database-generator-singularity-signature).
Run: python3 demo-soil-analysis-database-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 samples")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 samples: 46 rich samples and 54 plain samples; 0 on a server")
print("The generator reads 3 samples")

