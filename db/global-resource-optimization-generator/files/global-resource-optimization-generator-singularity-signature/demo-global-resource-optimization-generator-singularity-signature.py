"""Demo program for the Global Resource Optimization Generator Database (global-resource-optimization-generator-singularity-signature).
Run: python3 demo-global-resource-optimization-generator-singularity-signature.py
"""
units = [267, 178, 89]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 optimizations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 optimizations: 46 rich optimizations and 54 plain optimizations; 0 on a server")
print("The generator reads 3 optimizations")

