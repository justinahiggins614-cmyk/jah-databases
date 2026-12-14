"""Demo program for the Technical Training Generator Database (technical-training-generator-singularity-signature).
Run: python3 demo-technical-training-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 modules")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 modules: 46 rich modules and 54 plain modules; 0 on a server")
print("The generator reads 3 modules")

