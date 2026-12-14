"""Demo program for the Technology Valuation Model Generator Database (technology-valuation-model-generator-singularity-signature).
Run: python3 demo-technology-valuation-model-generator-singularity-signature.py
"""
units = [258, 172, 86]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 valuations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 valuations: 46 rich valuations and 54 plain valuations; 0 on a server")
print("The generator reads 3 valuations")

