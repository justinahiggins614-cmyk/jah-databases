"""Demo program for the Living Knowledge Base Generator Database (living-knowledge-base-generator-singularity-signature).
Run: python3 demo-living-knowledge-base-generator-singularity-signature.py
"""
units = [330, 220, 110]
total = sum(units)
largest = max(units)
average = total // 3
share = largest * 100 // total
print("The generator reads 3 facts")
print(f"Core: {total} marks in total, largest {largest}, average {average}, share {share} percent")
print("100 facts: 46 rich facts and 54 plain facts; 0 on a server")
print("The generator reads 3 facts")

