"""Demo program for the Additive Manufacturing Optimization Generator Database (additive-manufacturing-optimization-generator-singularity-signature).
Run: python3 demo-additive-manufacturing-optimization-generator-singularity-signature.py
"""
units = [303, 202, 101]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 optimizations")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 optimizations: 46 rich optimizations and 54 plain optimizations; 0 on a server")
print("The generator reads 3 optimizations")

