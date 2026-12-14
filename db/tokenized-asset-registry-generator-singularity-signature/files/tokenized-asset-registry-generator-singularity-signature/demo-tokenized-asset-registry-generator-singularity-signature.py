"""Demo program for the Tokenized Asset Registry Generator Database (tokenized-asset-registry-generator-singularity-signature).
Run: python3 demo-tokenized-asset-registry-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 registries")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 registries: 46 rich registries and 54 plain registries; 0 on a server")
print("The generator reads 3 registries")

