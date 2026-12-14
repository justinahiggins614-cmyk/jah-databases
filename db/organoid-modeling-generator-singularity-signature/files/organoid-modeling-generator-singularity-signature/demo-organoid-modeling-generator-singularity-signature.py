"""Demo program for the Organoid Modeling Generator Database (organoid-modeling-generator-singularity-signature).
Run: python3 demo-organoid-modeling-generator-singularity-signature.py
"""
units = [249, 166, 83]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 organoids")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 organoids: 46 rich organoids and 54 plain organoids; 0 on a server")
print("The generator reads 3 organoids")

