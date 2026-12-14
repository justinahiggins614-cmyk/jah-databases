"""Demo program for the Deployment Configuration Generator Database (deployment-configuration-generator-singularity-signature).
Run: python3 demo-deployment-configuration-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 deploys")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 deploys: 46 rich deploys and 54 plain deploys; 0 on a server")
print("The generator reads 3 deploys")

