"""Demo program for the Flood Risk Visualization Generator Database (flood-risk-visualization-generator-singularity-signature).
Run: python3 demo-flood-risk-visualization-generator-singularity-signature.py
"""
units = [294, 196, 98]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 zones")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 zones: 46 rich zones and 54 plain zones; 0 on a server")
print("The generator reads 3 zones")

