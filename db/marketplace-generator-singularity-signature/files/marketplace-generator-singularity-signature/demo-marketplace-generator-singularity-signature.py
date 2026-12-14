"""Demo program for the Marketplace Generator Database (marketplace-generator-singularity-signature).
Run: python3 demo-marketplace-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 vendors")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 vendors: 46 rich vendors and 54 plain vendors; 0 on a server")
print("The generator reads 3 vendors")

