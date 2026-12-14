"""Demo program for the Healthcare Accessibility Generator Database (healthcare-accessibility-generator-singularity-signature).
Run: python3 demo-healthcare-accessibility-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 paths")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 paths: 46 rich paths and 54 plain paths; 0 on a server")
print("The generator reads 3 paths")

