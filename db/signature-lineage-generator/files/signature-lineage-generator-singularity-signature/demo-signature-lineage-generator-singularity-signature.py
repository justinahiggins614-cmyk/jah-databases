"""Demo program for the Signature Lineage Generator Database (signature-lineage-generator-singularity-signature).
Run: python3 demo-signature-lineage-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 lineages")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 lineages: 46 rich lineages and 54 plain lineages; 0 on a server")
print("The generator reads 3 lineages")

