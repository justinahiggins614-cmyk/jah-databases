"""Demo program for the Pdf Tool Generator Database (pdf-tool-generator-singularity-signature).
Run: python3 demo-pdf-tool-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 tools")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 tools: 46 rich tools and 54 plain tools; 0 on a server")
print("The generator reads 3 tools")

