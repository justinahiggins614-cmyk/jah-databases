"""Demo program for the Universal Generator Results Archive Database (universal-generator-results-archive-singularity-signature).
Run: python3 demo-universal-generator-results-archive-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 files")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 files: 46 rich files and 54 plain files; 0 on a server")
print("The generator reads 3 files")

