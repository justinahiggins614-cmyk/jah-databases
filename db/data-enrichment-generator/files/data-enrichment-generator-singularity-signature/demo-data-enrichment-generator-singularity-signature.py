"""Demo program for the Data Enrichment Generator Database (data-enrichment-generator-singularity-signature).
Run: python3 demo-data-enrichment-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 details")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 details: 46 rich details and 54 plain details; 0 on a server")
print("The generator reads 3 details")

