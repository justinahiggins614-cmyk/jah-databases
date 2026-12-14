"""Demo program for the Mechanical Component Generator Database (mechanical-component-generator-singularity-signature).
Run: python3 demo-mechanical-component-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 components")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 components: 46 rich components and 54 plain components; 0 on a server")
print("The generator reads 3 components")

