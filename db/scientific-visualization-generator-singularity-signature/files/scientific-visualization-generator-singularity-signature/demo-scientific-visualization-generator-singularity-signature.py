"""Demo program for the Scientific Visualization Generator Database (scientific-visualization-generator-singularity-signature).
Run: python3 demo-scientific-visualization-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 charts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 charts: 46 rich charts and 54 plain charts; 0 on a server")
print("The generator reads 3 charts")

