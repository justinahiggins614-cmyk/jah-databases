"""Demo program for the Invasive Species Early-Warning Generator Database (invasive-species-early-warning-generator-singularity-signature).
Run: python3 demo-invasive-species-early-warning-generator-singularity-signature.py
"""
units = [339, 226, 113]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 warnings")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 warnings: 46 rich warnings and 54 plain warnings; 0 on a server")
print("The generator reads 3 warnings")

