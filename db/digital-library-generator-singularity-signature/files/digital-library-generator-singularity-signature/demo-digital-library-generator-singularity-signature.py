"""Demo program for the Digital Library Generator Database (digital-library-generator-singularity-signature).
Run: python3 demo-digital-library-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 libraries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 libraries: 46 rich libraries and 54 plain libraries; 0 on a server")
print("The generator reads 3 libraries")

