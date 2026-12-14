"""Demo program for the Synthetic Population Generator Database (synthetic-population-generator-singularity-signature).
Run: python3 demo-synthetic-population-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 populations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 populations: 46 rich populations and 54 plain populations; 0 on a server")
print("The generator reads 3 populations")

