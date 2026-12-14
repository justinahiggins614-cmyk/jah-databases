"""Demo program for the Digital Memory Scrapbook Generator Database (digital-memory-scrapbook-generator-singularity-signature).
Run: python3 demo-digital-memory-scrapbook-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 scrapbooks")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 scrapbooks: 46 rich scrapbooks and 54 plain scrapbooks; 0 on a server")
print("The generator reads 3 scrapbooks")

