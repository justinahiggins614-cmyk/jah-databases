"""Demo program for the Data Citation Generator Database (data-citation-generator-singularity-signature).
Run: python3 demo-data-citation-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 sources")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 sources: 46 rich sources and 54 plain sources; 0 on a server")
print("The generator reads 3 sources")

