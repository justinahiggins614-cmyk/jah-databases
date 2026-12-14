"""Demo program for the Software License Analyzer Generator Database (software-license-analyzer-generator-singularity-signature).
Run: python3 demo-software-license-analyzer-generator-singularity-signature.py
"""
units = [2238, 1492, 746]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 licenses")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 licenses: 46 rich licenses and 54 plain licenses; 0 on a server")
print("The generator reads 3 licenses")

