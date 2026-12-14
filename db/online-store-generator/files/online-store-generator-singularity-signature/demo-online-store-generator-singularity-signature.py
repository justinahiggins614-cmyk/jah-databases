"""Demo program for the Online Store Generator Database (online-store-generator-singularity-signature).
Run: python3 demo-online-store-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 storefronts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 storefronts: 46 rich storefronts and 54 plain storefronts; 0 on a server")
print("The generator reads 3 storefronts")

