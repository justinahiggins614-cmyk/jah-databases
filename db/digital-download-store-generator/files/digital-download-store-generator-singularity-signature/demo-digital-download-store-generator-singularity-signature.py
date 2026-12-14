"""Demo program for the Digital Download Store Generator Database (digital-download-store-generator-singularity-signature).
Run: python3 demo-digital-download-store-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 downloads")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 downloads: 46 rich downloads and 54 plain downloads; 0 on a server")
print("The generator reads 3 downloads")

