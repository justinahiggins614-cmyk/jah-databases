"""Demo program for the Signature Genome Generator Database (signature-genome-generator-singularity-signature).
Run: python3 demo-signature-genome-generator-singularity-signature.py
"""
units = [285, 190, 95]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 genomes")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 genomes: 46 rich genomes and 54 plain genomes; 0 on a server")
print("The generator reads 3 genomes")

