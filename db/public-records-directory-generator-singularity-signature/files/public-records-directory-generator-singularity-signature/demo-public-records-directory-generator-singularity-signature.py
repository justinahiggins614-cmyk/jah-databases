"""Demo program for the Public Records Directory Generator Database (public-records-directory-generator-singularity-signature).
Run: python3 demo-public-records-directory-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 directories")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 directories: 46 rich directories and 54 plain directories; 0 on a server")
print("The generator reads 3 directories")

