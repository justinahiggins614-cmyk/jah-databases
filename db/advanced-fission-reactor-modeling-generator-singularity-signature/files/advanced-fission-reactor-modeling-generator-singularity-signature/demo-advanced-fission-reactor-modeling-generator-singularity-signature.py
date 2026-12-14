"""Demo program for the Advanced Fission Reactor Modeling Generator Database (advanced-fission-reactor-modeling-generator-singularity-signature).
Run: python3 demo-advanced-fission-reactor-modeling-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 reactors")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 reactors: 46 rich reactors and 54 plain reactors; 0 on a server")
print("The generator reads 3 reactors")

