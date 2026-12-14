"""Demo program for the Genome Annotation Generator Database (genome-annotation-generator-singularity-signature).
Run: python3 demo-genome-annotation-generator-singularity-signature.py
"""
units = [321, 214, 107]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 annotations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 annotations: 46 rich annotations and 54 plain annotations; 0 on a server")
print("The generator reads 3 annotations")

