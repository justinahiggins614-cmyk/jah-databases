"""Demo program for the High-Entropy Alloy Research Generator Database (high-entropy-alloy-research-generator-singularity-signature).
Run: python3 demo-high-entropy-alloy-research-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 alloys")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 alloys: 46 rich alloys and 54 plain alloys; 0 on a server")
print("The generator reads 3 alloys")

