"""Demo program for the Digital Memory Reconstruction Generator Database (digital-memory-reconstruction-generator-singularity-signature).
Run: python3 demo-digital-memory-reconstruction-generator-singularity-signature.py
"""
units = [312, 208, 104]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 memories")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 memories: 46 rich memories and 54 plain memories; 0 on a server")
print("The generator reads 3 memories")

