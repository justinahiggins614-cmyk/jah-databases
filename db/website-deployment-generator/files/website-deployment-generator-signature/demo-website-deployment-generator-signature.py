"""Demo program for the Website Deployment Generator Database (website-deployment-generator-signature).
Run: python3 demo-website-deployment-generator-signature.py
"""
units = [1914, 1276, 638]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 deployments")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 deployments: 46 rich deployments and 54 plain deployments; 0 on a server")
print("The generator reads 3 deployments")

