"""Demo program for the Physics Research Environment Generator Database (physics-research-environment-generator-singularity-signature).
Run: python3 demo-physics-research-environment-generator-singularity-signature.py
"""
units = [771, 514, 257]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 environments")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 environments: 46 rich environments and 54 plain environments; 0 on a server")
print("The generator reads 3 environments")

