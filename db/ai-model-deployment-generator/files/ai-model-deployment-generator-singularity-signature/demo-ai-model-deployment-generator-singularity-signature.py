"""Demo program for the AI Model Deployment Generator Database (ai-model-deployment-generator-singularity-signature).
Run: python3 demo-ai-model-deployment-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 deployments")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 deployments: 46 rich deployments and 54 plain deployments; 0 on a server")
print("The generator reads 3 deployments")

