"""Demo program for the Drug Discovery Research Pipeline Generator Database (drug-discovery-research-pipeline-generator-singularity-signature).
Run: python3 demo-drug-discovery-research-pipeline-generator-singularity-signature.py
"""
units = [753, 502, 251]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 pipelines")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 pipelines: 46 rich pipelines and 54 plain pipelines; 0 on a server")
print("The generator reads 3 pipelines")

