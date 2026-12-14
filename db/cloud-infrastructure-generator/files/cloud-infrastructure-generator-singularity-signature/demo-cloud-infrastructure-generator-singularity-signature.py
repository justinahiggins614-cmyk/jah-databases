"""Demo program for the Cloud Infrastructure Generator Database (cloud-infrastructure-generator-singularity-signature).
Run: python3 demo-cloud-infrastructure-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 clusters")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 clusters: 46 rich clusters and 54 plain clusters; 0 on a server")
print("The generator reads 3 clusters")

