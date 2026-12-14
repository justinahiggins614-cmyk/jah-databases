"""Demo program for the Materials Discovery Research Generator Database (materials-discovery-research-generator-singularity-signature).
Run: python3 demo-materials-discovery-research-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 discoveries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 discoveries: 46 rich discoveries and 54 plain discoveries; 0 on a server")
print("The generator reads 3 discoveries")

