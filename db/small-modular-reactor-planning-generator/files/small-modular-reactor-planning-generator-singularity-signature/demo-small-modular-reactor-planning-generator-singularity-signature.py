"""Demo program for the Small Modular Reactor Planning Generator Database (small-modular-reactor-planning-generator-singularity-signature).
Run: python3 demo-small-modular-reactor-planning-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 reactors")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 reactors: 46 rich reactors and 54 plain reactors; 0 on a server")
print("The generator reads 3 reactors")

