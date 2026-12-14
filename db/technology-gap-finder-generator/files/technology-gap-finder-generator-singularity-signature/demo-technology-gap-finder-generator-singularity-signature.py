"""Demo program for the Technology Gap Finder Generator Database (technology-gap-finder-generator-singularity-signature).
Run: python3 demo-technology-gap-finder-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 gaps")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 gaps: 46 rich gaps and 54 plain gaps; 0 on a server")
print("The generator reads 3 gaps")

