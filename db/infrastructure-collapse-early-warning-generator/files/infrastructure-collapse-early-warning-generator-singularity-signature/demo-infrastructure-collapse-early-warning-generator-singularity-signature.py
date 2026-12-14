"""Demo program for the Infrastructure Collapse Early-Warning Generator Database (infrastructure-collapse-early-warning-generator-singularity-signature).
Run: python3 demo-infrastructure-collapse-early-warning-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 warnings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 warnings: 46 rich warnings and 54 plain warnings; 0 on a server")
print("The generator reads 3 warnings")

