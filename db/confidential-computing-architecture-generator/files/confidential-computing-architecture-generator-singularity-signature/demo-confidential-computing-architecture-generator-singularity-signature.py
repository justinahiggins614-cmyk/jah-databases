"""Demo program for the Confidential Computing Architecture Generator Database (confidential-computing-architecture-generator-singularity-signature).
Run: python3 demo-confidential-computing-architecture-generator-singularity-signature.py
"""
units = [276, 184, 92]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 enclaves")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 enclaves: 46 rich enclaves and 54 plain enclaves; 0 on a server")
print("The generator reads 3 enclaves")

