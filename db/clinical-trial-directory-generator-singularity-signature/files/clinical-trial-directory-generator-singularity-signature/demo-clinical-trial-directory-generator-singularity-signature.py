"""Demo program for the Clinical Trial Directory Generator Database (clinical-trial-directory-generator-singularity-signature).
Run: python3 demo-clinical-trial-directory-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 entries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 entries: 46 rich entries and 54 plain entries; 0 on a server")
print("The generator reads 3 entries")

