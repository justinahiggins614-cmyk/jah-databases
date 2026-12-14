"""Demo program for the Data Integrity Architecture Generator Database (data-integrity-architecture-generator-singularity-signature).
Run: python3 demo-data-integrity-architecture-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 architectures")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 architectures: 46 rich architectures and 54 plain architectures; 0 on a server")
print("The generator reads 3 architectures")

