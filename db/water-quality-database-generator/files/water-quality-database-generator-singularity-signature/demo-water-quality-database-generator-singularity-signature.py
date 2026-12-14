"""Demo program for the Water Quality Database Generator Database (water-quality-database-generator-singularity-signature).
Run: python3 demo-water-quality-database-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 samples")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 samples: 46 rich samples and 54 plain samples; 0 on a server")
print("The generator reads 3 samples")

