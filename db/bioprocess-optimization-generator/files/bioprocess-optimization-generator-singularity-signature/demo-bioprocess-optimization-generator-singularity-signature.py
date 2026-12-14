"""Demo program for the Bioprocess Optimization Generator Database (bioprocess-optimization-generator-singularity-signature).
Run: python3 demo-bioprocess-optimization-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 batches")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 batches: 46 rich batches and 54 plain batches; 0 on a server")
print("The generator reads 3 batches")

