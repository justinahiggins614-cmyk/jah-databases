"""Demo program for the Typography System Generator Database (typography-system-generator-singularity-signature).
Run: python3 demo-typography-system-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 typefaces")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 typefaces: 46 rich typefaces and 54 plain typefaces; 0 on a server")
print("The generator reads 3 typefaces")

