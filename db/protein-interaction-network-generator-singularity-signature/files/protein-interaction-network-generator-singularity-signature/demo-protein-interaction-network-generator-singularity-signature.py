"""Demo program for the Protein Interaction Network Generator Database (protein-interaction-network-generator-singularity-signature).
Run: python3 demo-protein-interaction-network-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 interactions")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 interactions: 46 rich interactions and 54 plain interactions; 0 on a server")
print("The generator reads 3 interactions")

