"""Demo program for the Global Connectivity Mapping Generator Database (global-connectivity-mapping-generator-singularity-signature).
Run: python3 demo-global-connectivity-mapping-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 maps")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 maps: 46 rich maps and 54 plain maps; 0 on a server")
print("The generator reads 3 maps")

