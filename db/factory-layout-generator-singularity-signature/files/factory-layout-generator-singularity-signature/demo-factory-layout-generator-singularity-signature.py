"""Demo program for the Factory Layout Generator Database (factory-layout-generator-singularity-signature).
Run: python3 demo-factory-layout-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 stations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 stations: 46 rich stations and 54 plain stations; 0 on a server")
print("The generator reads 3 stations")

