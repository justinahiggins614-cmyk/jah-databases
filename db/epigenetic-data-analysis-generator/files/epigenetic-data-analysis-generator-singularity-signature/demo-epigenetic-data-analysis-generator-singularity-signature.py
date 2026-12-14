"""Demo program for the Epigenetic Data Analysis Generator Database (epigenetic-data-analysis-generator-singularity-signature).
Run: python3 demo-epigenetic-data-analysis-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 tags")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 tags: 46 rich tags and 54 plain tags; 0 on a server")
print("The generator reads 3 tags")

