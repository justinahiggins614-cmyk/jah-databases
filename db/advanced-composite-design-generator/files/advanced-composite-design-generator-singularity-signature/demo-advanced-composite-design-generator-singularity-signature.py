"""Demo program for the Advanced Composite Design Generator Database (advanced-composite-design-generator-singularity-signature).
Run: python3 demo-advanced-composite-design-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 composites")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 composites: 46 rich composites and 54 plain composites; 0 on a server")
print("The generator reads 3 composites")

